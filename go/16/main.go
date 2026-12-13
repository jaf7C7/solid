package main

import (
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"strings"
)

// ErrNotFound is returned by a SettingsStore when a key has no value.
var ErrNotFound = errors.New("setting not found")

// SettingsStore looks up configuration values by key.
type SettingsStore interface {
	Get(key string) (string, error)
}

type memoryStore struct {
	values map[string]string
}

func (m *memoryStore) Get(key string) (string, error) {
	v, ok := m.values[key]
	if !ok {
		return "", ErrNotFound
	}
	return v, nil
}

// fileStore keeps one setting per file, named after the key.
type fileStore struct {
	dir string
}

func (f *fileStore) Get(key string) (string, error) {
	b, err := os.ReadFile(filepath.Join(f.dir, key))
	if err != nil {
		return "", fmt.Errorf("reading setting %q: %w", key, err)
	}
	return strings.TrimSpace(string(b)), nil
}

// settingOrDefault returns the stored value for key, or def if none is set.
func settingOrDefault(s SettingsStore, key, def string) (string, error) {
	v, err := s.Get(key)
	if errors.Is(err, ErrNotFound) {
		return def, nil
	}
	if err != nil {
		return "", err
	}
	return v, nil
}

func main() {
	dir, err := os.MkdirTemp("", "settings")
	if err != nil {
		fmt.Println("error:", err)
		return
	}
	defer os.RemoveAll(dir)
	os.WriteFile(filepath.Join(dir, "region"), []byte("eu-west-2\n"), 0o644)

	stores := map[string]SettingsStore{
		"memory": &memoryStore{values: map[string]string{"region": "eu-west-2"}},
		"file":   &fileStore{dir: dir},
	}

	for _, name := range []string{"memory", "file"} {
		s := stores[name]
		region, err := settingOrDefault(s, "region", "us-east-1")
		fmt.Printf("%-6s region=%q err=%v\n", name, region, err)
		timeout, err := settingOrDefault(s, "timeout", "30s")
		fmt.Printf("%-6s timeout=%q err=%v\n", name, timeout, err)
	}
}
