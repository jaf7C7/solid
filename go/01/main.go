package main

import (
	"fmt"
	"io"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"time"
)

type Logger struct {
	mu      sync.Mutex
	path    string
	file    *os.File
	size    int64
	maxSize int64
	keep    int

	alerts         io.Writer
	alertThreshold int
	windowStart    time.Time
	errorsInWindow int
}

func NewLogger(path string, maxSize int64, keep int, alerts io.Writer) (*Logger, error) {
	l := &Logger{path: path, maxSize: maxSize, keep: keep, alerts: alerts, alertThreshold: 3}
	if err := l.open(); err != nil {
		return nil, err
	}
	return l, nil
}

func (l *Logger) open() error {
	f, err := os.OpenFile(l.path, os.O_CREATE|os.O_APPEND|os.O_WRONLY, 0o644)
	if err != nil {
		return err
	}
	info, err := f.Stat()
	if err != nil {
		f.Close()
		return err
	}
	l.file, l.size = f, info.Size()
	return nil
}

func (l *Logger) Info(msg string, kv ...any)  { l.log("INFO", msg, kv) }
func (l *Logger) Error(msg string, kv ...any) { l.log("ERROR", msg, kv) }

func (l *Logger) log(level, msg string, kv []any) {
	l.mu.Lock()
	defer l.mu.Unlock()

	now := time.Now()
	var b strings.Builder
	fmt.Fprintf(&b, "%s %-5s %s", now.Format(time.RFC3339), level, msg)
	for i := 0; i+1 < len(kv); i += 2 {
		fmt.Fprintf(&b, " %v=%q", kv[i], fmt.Sprint(kv[i+1]))
	}
	b.WriteByte('\n')

	if l.size+int64(b.Len()) > l.maxSize {
		l.rotate()
	}
	n, _ := l.file.WriteString(b.String())
	l.size += int64(n)

	if level == "ERROR" {
		if now.Sub(l.windowStart) > time.Minute {
			l.windowStart, l.errorsInWindow = now, 0
		}
		l.errorsInWindow++
		if l.errorsInWindow == l.alertThreshold {
			fmt.Fprintf(l.alerts, "ALERT: %d errors in the last minute, latest: %s\n", l.errorsInWindow, msg)
		}
	}
}

func (l *Logger) rotate() {
	l.file.Close()
	for i := l.keep - 1; i >= 1; i-- {
		os.Rename(fmt.Sprintf("%s.%d", l.path, i), fmt.Sprintf("%s.%d", l.path, i+1))
	}
	os.Rename(l.path, l.path+".1")
	l.open()
}

func (l *Logger) Close() error {
	l.mu.Lock()
	defer l.mu.Unlock()
	return l.file.Close()
}

func main() {
	dir, err := os.MkdirTemp("", "logs")
	if err != nil {
		fmt.Println("error:", err)
		return
	}
	defer os.RemoveAll(dir)

	log, err := NewLogger(filepath.Join(dir, "app.log"), 200, 3, os.Stdout)
	if err != nil {
		fmt.Println("error:", err)
		return
	}
	log.Info("server started", "port", 8080)
	log.Error("payment declined", "order", 17)
	log.Info("request", "path", "/health")
	log.Error("payment declined", "order", 18)
	log.Error("database timeout", "query", "select")
	log.Close()

	files, _ := filepath.Glob(filepath.Join(dir, "*"))
	for _, f := range files {
		b, _ := os.ReadFile(f)
		fmt.Printf("log file: %s (%d lines)\n", filepath.Base(f), strings.Count(string(b), "\n"))
	}
}
