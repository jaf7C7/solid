// Package ledger records money moving in and out of accounts.
package ledger

import (
	"encoding/json"
	"errors"
	"fmt"

	"exercises/12/storage"
)

type Entry struct {
	ID          string `json:"id"`
	Account     string `json:"account"`
	AmountPence int    `json:"amount_pence"`
	Memo        string `json:"memo"`
}

type Ledger struct {
	store storage.Store
}

func New(s storage.Store) *Ledger {
	return &Ledger{store: s}
}

func bucketFor(account string) string {
	return "ledger-" + account
}

// Record adds an entry to the ledger. Zero-value entries are rejected.
func (l *Ledger) Record(e Entry) error {
	if e.AmountPence == 0 {
		return errors.New("ledger: entry has no amount")
	}
	if _, err := l.Find(e.Account, e.ID); err == nil {
		return fmt.Errorf("ledger: duplicate entry %s", e.ID)
	}
	body, err := json.Marshal(e)
	if err != nil {
		return err
	}
	return l.store.Put(storage.Record{Bucket: bucketFor(e.Account), Key: e.ID, Body: body})
}

// Find returns a previously recorded entry.
func (l *Ledger) Find(account, id string) (Entry, error) {
	rec, err := l.store.Get(bucketFor(account), id)
	if err != nil {
		return Entry{}, err
	}
	var e Entry
	err = json.Unmarshal(rec.Body, &e)
	return e, err
}
