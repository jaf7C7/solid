// Package storage persists blobs on local disk.
package storage

import (
	"errors"
	"os"
	"path/filepath"
)

var ErrNoRecord = errors.New("storage: no such record")

// Record is a blob stored under a bucket and key.
type Record struct {
	Bucket string
	Key    string
	Body   []byte
}

// Store is implemented by anything that can store and fetch records.
type Store interface {
	Put(r Record) error
	Get(bucket, key string) (Record, error)
}

// DiskStore stores each record as a file at Root/Bucket/Key.
type DiskStore struct {
	Root string
}

func (d *DiskStore) Put(r Record) error {
	dir := filepath.Join(d.Root, r.Bucket)
	if err := os.MkdirAll(dir, 0o755); err != nil {
		return err
	}
	return os.WriteFile(filepath.Join(dir, r.Key), r.Body, 0o644)
}

func (d *DiskStore) Get(bucket, key string) (Record, error) {
	b, err := os.ReadFile(filepath.Join(d.Root, bucket, key))
	if errors.Is(err, os.ErrNotExist) {
		return Record{}, ErrNoRecord
	}
	if err != nil {
		return Record{}, err
	}
	return Record{Bucket: bucket, Key: key, Body: b}, nil
}
