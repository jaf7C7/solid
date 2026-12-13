package main

import (
	"bytes"
	"fmt"
	"io"
)

// previewBuffer keeps only the first max bytes written to it, for showing a
// short preview of a long report in the UI.
type previewBuffer struct {
	buf []byte
	max int
}

func (p *previewBuffer) Write(b []byte) (int, error) {
	room := p.max - len(p.buf)
	if room <= 0 {
		return 0, nil
	}
	if len(b) > room {
		b = b[:room]
	}
	p.buf = append(p.buf, b...)
	return len(b), nil
}

func (p *previewBuffer) String() string { return string(p.buf) }

// writeReport writes a report to w, returning an error if any of it could not
// be written.
func writeReport(w io.Writer, title string, lines []string) error {
	if _, err := fmt.Fprintf(w, "== %s ==\n", title); err != nil {
		return err
	}
	for _, l := range lines {
		if _, err := fmt.Fprintln(w, l); err != nil {
			return err
		}
	}
	_, err := fmt.Fprintf(w, "(%d lines)\n", len(lines))
	return err
}

func main() {
	lines := []string{
		"2026-01-01 revenue £12,400",
		"2026-01-02 revenue £9,850",
		"2026-01-03 revenue £14,120",
	}

	var full bytes.Buffer
	err := writeReport(&full, "Daily revenue", lines)
	fmt.Printf("full report (err=%v):\n%s\n", err, full.String())

	preview := &previewBuffer{max: 40}
	err = writeReport(preview, "Daily revenue", lines)
	fmt.Printf("preview (err=%v):\n%s\n", err, preview.String())
}
