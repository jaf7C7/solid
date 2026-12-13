package main

import (
	"fmt"
	"os"
	"strconv"
	"time"
)

type Config struct {
	HTTPAddr     string
	ReadTimeout  time.Duration
	WriteTimeout time.Duration
	TLSCertFile  string
	TLSKeyFile   string

	DatabaseURL string
	DBMaxConns  int
	DBMaxIdle   int
	RedisAddr   string
	RedisDB     int

	SMTPHost     string
	SMTPPort     int
	SMTPUser     string
	SMTPPassword string
	AdminEmails  []string

	LogLevel     string
	LogFormat    string
	FeatureFlags map[string]bool

	RateLimitPerMinute int
	RateLimitBurst     int
}

func envInt(key string, def int) int {
	if v, err := strconv.Atoi(os.Getenv(key)); err == nil {
		return v
	}
	return def
}

func LoadConfig() *Config {
	return &Config{
		HTTPAddr:           ":8080",
		ReadTimeout:        5 * time.Second,
		WriteTimeout:       10 * time.Second,
		DatabaseURL:        os.Getenv("DATABASE_URL"),
		DBMaxConns:         envInt("DB_MAX_CONNS", 20),
		DBMaxIdle:          envInt("DB_MAX_IDLE", 5),
		RedisAddr:          "localhost:6379",
		SMTPHost:           "localhost",
		SMTPPort:           envInt("SMTP_PORT", 25),
		LogLevel:           "info",
		LogFormat:          "json",
		FeatureFlags:       map[string]bool{},
		RateLimitPerMinute: envInt("RATE_LIMIT_PER_MINUTE", 60),
		RateLimitBurst:     envInt("RATE_LIMIT_BURST", 3),
	}
}

type bucket struct {
	tokens float64
	last   time.Time
}

// RateLimiter is a per-client token bucket.
type RateLimiter struct {
	cfg     *Config
	buckets map[string]*bucket
}

func NewRateLimiter(cfg *Config) *RateLimiter {
	return &RateLimiter{cfg: cfg, buckets: map[string]*bucket{}}
}

// Allow reports whether clientID may make a request at time now.
func (rl *RateLimiter) Allow(clientID string, now time.Time) bool {
	burst := float64(rl.cfg.RateLimitBurst)
	b, ok := rl.buckets[clientID]
	if !ok {
		b = &bucket{tokens: burst, last: now}
		rl.buckets[clientID] = b
	}
	perSecond := float64(rl.cfg.RateLimitPerMinute) / 60
	b.tokens = min(burst, b.tokens+now.Sub(b.last).Seconds()*perSecond)
	b.last = now
	if b.tokens < 1 {
		return false
	}
	b.tokens--
	return true
}

func main() {
	rl := NewRateLimiter(LoadConfig())

	start := time.Date(2026, 1, 1, 12, 0, 0, 0, time.UTC)
	for i, offset := range []time.Duration{0, 100 * time.Millisecond, 200 * time.Millisecond, 300 * time.Millisecond, 2 * time.Second} {
		fmt.Printf("request %d at +%v: allowed=%v\n", i+1, offset, rl.Allow("client-a", start.Add(offset)))
	}
}
