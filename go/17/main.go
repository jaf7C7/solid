package main

import (
	"fmt"
	"sync"
)

// Plugin is a component the host loads at startup.
type Plugin interface {
	Name() string
	Init(cfg map[string]string) error
	Start() error
	Stop() error
	Reload(cfg map[string]string) error
	Health() error
	Metrics() map[string]float64
}

type cachePlugin struct {
	mu      sync.Mutex
	size    int
	entries map[string]string
	hits    int
}

func (c *cachePlugin) Name() string { return "cache" }

func (c *cachePlugin) Init(cfg map[string]string) error {
	_, err := fmt.Sscan(cfg["cache.size"], &c.size)
	return err
}

func (c *cachePlugin) Start() error {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.entries = make(map[string]string, c.size)
	return nil
}

func (c *cachePlugin) Stop() error {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.entries = nil
	return nil
}

func (c *cachePlugin) Reload(cfg map[string]string) error {
	if err := c.Stop(); err != nil {
		return err
	}
	if err := c.Init(cfg); err != nil {
		return err
	}
	return c.Start()
}

func (c *cachePlugin) Health() error {
	c.mu.Lock()
	defer c.mu.Unlock()
	if c.entries == nil {
		return fmt.Errorf("cache not started")
	}
	return nil
}

func (c *cachePlugin) Metrics() map[string]float64 {
	c.mu.Lock()
	defer c.mu.Unlock()
	return map[string]float64{"entries": float64(len(c.entries)), "hits": float64(c.hits)}
}

// bannerPlugin prints a message when the host starts.
type bannerPlugin struct {
	text string
}

func (b *bannerPlugin) Name() string { return "banner" }

func (b *bannerPlugin) Init(cfg map[string]string) error {
	b.text = cfg["banner.text"]
	return nil
}

func (b *bannerPlugin) Start() error {
	fmt.Println("***", b.text, "***")
	return nil
}

func (b *bannerPlugin) Stop() error                        { return nil }
func (b *bannerPlugin) Reload(cfg map[string]string) error { return nil }
func (b *bannerPlugin) Health() error                      { return nil }
func (b *bannerPlugin) Metrics() map[string]float64        { return nil }

type Host struct {
	plugins []Plugin
}

func (h *Host) Start(cfg map[string]string) error {
	for _, p := range h.plugins {
		if err := p.Init(cfg); err != nil {
			return fmt.Errorf("%s: %w", p.Name(), err)
		}
		if err := p.Start(); err != nil {
			return fmt.Errorf("%s: %w", p.Name(), err)
		}
	}
	return nil
}

func (h *Host) Report() {
	for _, p := range h.plugins {
		fmt.Printf("%-7s health=%v metrics=%v\n", p.Name(), p.Health(), p.Metrics())
	}
}

func (h *Host) Stop() {
	for i := len(h.plugins) - 1; i >= 0; i-- {
		h.plugins[i].Stop()
	}
}

func main() {
	h := &Host{plugins: []Plugin{&bannerPlugin{}, &cachePlugin{}}}
	cfg := map[string]string{"banner.text": "service starting", "cache.size": "128"}
	if err := h.Start(cfg); err != nil {
		fmt.Println("error:", err)
		return
	}
	h.Report()
	h.Stop()
}
