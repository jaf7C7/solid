package main

import (
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"sort"
)

type fileStore struct {
	dir string
}

func (f *fileStore) load(poll string) (map[string]int, error) {
	counts := map[string]int{}
	b, err := os.ReadFile(filepath.Join(f.dir, poll+".json"))
	if errors.Is(err, os.ErrNotExist) {
		return counts, nil
	}
	if err != nil {
		return nil, err
	}
	return counts, json.Unmarshal(b, &counts)
}

func (f *fileStore) save(poll string, counts map[string]int) error {
	if err := os.MkdirAll(f.dir, 0o755); err != nil {
		return err
	}
	b, err := json.Marshal(counts)
	if err != nil {
		return err
	}
	return os.WriteFile(filepath.Join(f.dir, poll+".json"), b, 0o644)
}

var store = &fileStore{dir: filepath.Join(os.TempDir(), fmt.Sprintf("polls-%d", os.Getpid()))}

var polls = map[string][]string{
	"lunch": {"pizza", "sushi", "salad"},
}

// Vote records one vote for option in poll.
func Vote(poll, option string) error {
	options, ok := polls[poll]
	if !ok {
		return fmt.Errorf("no such poll %q", poll)
	}
	valid := false
	for _, o := range options {
		valid = valid || o == option
	}
	if !valid {
		return fmt.Errorf("%q is not an option in %q", option, poll)
	}

	counts, err := store.load(poll)
	if err != nil {
		return err
	}
	counts[option]++
	return store.save(poll, counts)
}

// Winner returns the option with the most votes, breaking ties alphabetically.
func Winner(poll string) (string, int, error) {
	counts, err := store.load(poll)
	if err != nil {
		return "", 0, err
	}
	if len(counts) == 0 {
		return "", 0, errors.New("no votes yet")
	}
	options := make([]string, 0, len(counts))
	for o := range counts {
		options = append(options, o)
	}
	sort.Slice(options, func(i, j int) bool {
		if counts[options[i]] != counts[options[j]] {
			return counts[options[i]] > counts[options[j]]
		}
		return options[i] < options[j]
	})
	return options[0], counts[options[0]], nil
}

func main() {
	defer os.RemoveAll(store.dir)

	for _, v := range []string{"pizza", "sushi", "pizza", "tacos", "salad"} {
		if err := Vote("lunch", v); err != nil {
			fmt.Println("error:", err)
		}
	}
	w, n, err := Winner("lunch")
	fmt.Printf("winner: %s with %d votes (err=%v)\n", w, n, err)
}
