package main

import (
	"regexp"
	"testing"

	"exercises/internal/testutil"
)

// The exact network error depends on the machine, so it's masked before
// comparing.
var networkError = regexp.MustCompile(`(sending welcome email: ).*`)

func TestOutput(t *testing.T) {
	out := testutil.Output(t, main)
	testutil.Golden(t, networkError.ReplaceAllString(out, "${1}<error>"))
}
