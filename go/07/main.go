package main

import (
	"bufio"
	"fmt"
	"io"
	"os"
	"sort"
	"strings"
)

// wordFrequencies counts how often each word appears in src.
func wordFrequencies(src io.ReadWriteSeeker) (map[string]int, error) {
	if _, err := src.Seek(0, io.SeekStart); err != nil {
		return nil, err
	}
	counts := make(map[string]int)
	sc := bufio.NewScanner(src)
	sc.Split(bufio.ScanWords)
	for sc.Scan() {
		w := strings.ToLower(strings.Trim(sc.Text(), ".,;:!?\"'()"))
		if w != "" {
			counts[w]++
		}
	}
	return counts, sc.Err()
}

func topWords(counts map[string]int, n int) []string {
	words := make([]string, 0, len(counts))
	for w := range counts {
		words = append(words, w)
	}
	sort.Slice(words, func(i, j int) bool {
		if counts[words[i]] != counts[words[j]] {
			return counts[words[i]] > counts[words[j]]
		}
		return words[i] < words[j]
	})
	if len(words) > n {
		words = words[:n]
	}
	return words
}

const text = `It was the best of times, it was the worst of times, it was the
age of wisdom, it was the age of foolishness, it was the epoch of belief.`

func main() {
	// The text is already in memory, but it has to go through a temporary file
	// before it can be analysed.
	f, err := os.CreateTemp("", "words")
	if err != nil {
		fmt.Println("error:", err)
		return
	}
	defer os.Remove(f.Name())
	defer f.Close()
	if _, err := f.WriteString(text); err != nil {
		fmt.Println("error:", err)
		return
	}

	counts, err := wordFrequencies(f)
	if err != nil {
		fmt.Println("error:", err)
		return
	}
	for _, w := range topWords(counts, 5) {
		fmt.Printf("%-8s %d\n", w, counts[w])
	}
}
