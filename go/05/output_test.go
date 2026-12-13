package main

import (
	"regexp"
	"testing"

	"exercises/internal/testutil"
)

// Timings vary from run to run, so they're masked before comparing.
var durations = regexp.MustCompile(`\d+(\.\d+)?(ns|µs|ms|s)\b`)

func TestOutput(t *testing.T) {
	out := testutil.Output(t, main)
	testutil.Golden(t, durations.ReplaceAllString(out, "<duration>"))
}
