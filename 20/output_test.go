package main

import (
	"testing"

	"exercises/internal/testutil"
)

func TestOutput(t *testing.T) {
	testutil.Golden(t, testutil.Output(t, main))
}
