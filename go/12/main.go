package main

import (
	"fmt"
	"os"

	"exercises/12/ledger"
	"exercises/12/storage"
)

func main() {
	dir, err := os.MkdirTemp("", "ledger")
	if err != nil {
		fmt.Println("error:", err)
		return
	}
	defer os.RemoveAll(dir)

	l := ledger.New(&storage.DiskStore{Root: dir})

	entries := []ledger.Entry{
		{ID: "e1", Account: "acc-1", AmountPence: 5000, Memo: "opening balance"},
		{ID: "e2", Account: "acc-1", AmountPence: -1200, Memo: "coffee machine"},
		{ID: "e2", Account: "acc-1", AmountPence: -1200, Memo: "coffee machine"},
		{ID: "e3", Account: "acc-1", AmountPence: 0, Memo: "nothing"},
	}
	for _, e := range entries {
		if err := l.Record(e); err != nil {
			fmt.Println("error:", err)
		}
	}

	e, err := l.Find("acc-1", "e2")
	fmt.Printf("%+v %v\n", e, err)
}
