package main

import (
	"context"
	"fmt"
	"time"
)

// PriceSource returns the latest price for a ticker symbol. Implementations
// must return ctx.Err() as soon as ctx is cancelled or its deadline passes.
type PriceSource interface {
	Price(ctx context.Context, symbol string) (float64, error)
}

// exchangeSource simulates calling a remote exchange.
type exchangeSource struct {
	latency time.Duration
}

func (e *exchangeSource) Price(ctx context.Context, symbol string) (float64, error) {
	select {
	case <-time.After(e.latency):
		return 101.25, nil
	case <-ctx.Done():
		return 0, ctx.Err()
	}
}

// replaySource replays recorded prices, spaced out to mimic real-time ticks.
type replaySource struct {
	prices map[string]float64
	tick   time.Duration
}

func (r *replaySource) Price(ctx context.Context, symbol string) (float64, error) {
	time.Sleep(r.tick)
	p, ok := r.prices[symbol]
	if !ok {
		return 0, fmt.Errorf("no recorded price for %s", symbol)
	}
	return p, nil
}

// quote fetches a price, giving up after 100ms so the page can still render.
func quote(src PriceSource, symbol string) {
	ctx, cancel := context.WithTimeout(context.Background(), 100*time.Millisecond)
	defer cancel()

	start := time.Now()
	p, err := src.Price(ctx, symbol)
	elapsed := time.Since(start).Round(10 * time.Millisecond)
	if err != nil {
		fmt.Printf("  %s: unavailable (%v) after %v\n", symbol, err, elapsed)
		return
	}
	fmt.Printf("  %s: %.2f after %v\n", symbol, p, elapsed)
}

func main() {
	fmt.Println("exchange:")
	quote(&exchangeSource{latency: 400 * time.Millisecond}, "ACME")
	fmt.Println("replay:")
	quote(&replaySource{prices: map[string]float64{"ACME": 99.80}, tick: 400 * time.Millisecond}, "ACME")
}
