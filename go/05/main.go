package main

import (
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"os"
	"time"
)

type Options struct {
	CORSOrigin    string
	RequireAPIKey bool
	APIKey        string
	LogRequests   bool
	NoCache       bool
}

type Server struct {
	opts Options
	log  io.Writer
}

type statusRecorder struct {
	http.ResponseWriter
	status int
}

func (s *statusRecorder) WriteHeader(code int) {
	s.status = code
	s.ResponseWriter.WriteHeader(code)
}

func (s *Server) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	start := time.Now()
	rec := &statusRecorder{ResponseWriter: w, status: http.StatusOK}

	if s.opts.CORSOrigin != "" {
		rec.Header().Set("Access-Control-Allow-Origin", s.opts.CORSOrigin)
	}
	if s.opts.NoCache {
		rec.Header().Set("Cache-Control", "no-store")
	}
	if s.opts.RequireAPIKey && r.Header.Get("X-API-Key") != s.opts.APIKey {
		http.Error(rec, "unauthorised", http.StatusUnauthorized)
	} else {
		s.hello(rec, r)
	}
	if s.opts.LogRequests {
		fmt.Fprintf(s.log, "%s %s %d %v\n", r.Method, r.URL.Path, rec.status, time.Since(start).Round(time.Microsecond))
	}
}

func (s *Server) hello(w http.ResponseWriter, r *http.Request) {
	name := r.URL.Query().Get("name")
	if name == "" {
		name = "world"
	}
	fmt.Fprintf(w, "hello, %s\n", name)
}

func main() {
	srv := &Server{
		opts: Options{CORSOrigin: "*", RequireAPIKey: true, APIKey: "secret", LogRequests: true},
		log:  os.Stdout,
	}

	for _, key := range []string{"secret", "wrong"} {
		req := httptest.NewRequest("GET", "/hello?name=gopher", nil)
		req.Header.Set("X-API-Key", key)
		rr := httptest.NewRecorder()
		srv.ServeHTTP(rr, req)
		fmt.Printf("-> %d %q cors=%q\n", rr.Code, rr.Body.String(), rr.Header().Get("Access-Control-Allow-Origin"))
	}
}
