// Package testutil runs an exercise's main function and compares what it
// prints against a golden file.
package testutil

import (
	"bytes"
	"flag"
	"io"
	"os"
	"path/filepath"
	"regexp"
	"strings"
	"testing"
	"time"
)

var update = flag.Bool("update", false, "rewrite testdata/output.golden with the current output")

var tempPath = regexp.MustCompile(regexp.QuoteMeta(filepath.Clean(os.TempDir())) + `/[^/\s"]+`)

// Output runs fn and returns everything it wrote to os.Stdout. Temporary
// directory paths are replaced with $TMP, and the local time zone is UTC while
// fn runs, so the output is the same on every machine.
func Output(t *testing.T, fn func()) string {
	t.Helper()

	r, w, err := os.Pipe()
	if err != nil {
		t.Fatal(err)
	}
	stdout, local := os.Stdout, time.Local
	os.Stdout, time.Local = w, time.UTC
	defer func() { os.Stdout, time.Local = stdout, local }()

	done := make(chan []byte)
	go func() {
		b, _ := io.ReadAll(r)
		done <- b
	}()

	fn()
	w.Close()
	out := <-done
	r.Close()

	return tempPath.ReplaceAllString(string(out), "$$TMP")
}

// Golden compares got with testdata/output.golden, or rewrites the file when
// the -update flag is set.
func Golden(t *testing.T, got string) {
	t.Helper()

	path := filepath.Join("testdata", "output.golden")
	if *update {
		if err := os.MkdirAll("testdata", 0o755); err != nil {
			t.Fatal(err)
		}
		if err := os.WriteFile(path, []byte(got), 0o644); err != nil {
			t.Fatal(err)
		}
		return
	}

	want, err := os.ReadFile(path)
	if err != nil {
		t.Fatalf("reading golden file (run with -update to create it): %v", err)
	}
	if !bytes.Equal(want, []byte(got)) {
		t.Errorf("output differs from %s\n%s", path, diff(string(want), got))
	}
}

func diff(want, got string) string {
	w := strings.Split(want, "\n")
	g := strings.Split(got, "\n")
	var b strings.Builder
	for i := 0; i < max(len(w), len(g)); i++ {
		var wl, gl string
		if i < len(w) {
			wl = w[i]
		}
		if i < len(g) {
			gl = g[i]
		}
		if wl == gl {
			b.WriteString("  " + wl + "\n")
			continue
		}
		if i < len(w) {
			b.WriteString("- " + wl + "\n")
		}
		if i < len(g) {
			b.WriteString("+ " + gl + "\n")
		}
	}
	return b.String()
}
