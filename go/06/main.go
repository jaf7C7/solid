package main

import (
	"encoding/json"
	"fmt"
	"html"
	"os"
	"path/filepath"
	"strings"
)

type LineItem struct {
	Description string
	Quantity    int
	UnitPence   int
}

type Invoice struct {
	Number   string
	Customer string
	Items    []LineItem
	VATRate  float64
}

func (inv *Invoice) Subtotal() int {
	total := 0
	for _, it := range inv.Items {
		total += it.Quantity * it.UnitPence
	}
	return total
}

func (inv *Invoice) VAT() int {
	return int(float64(inv.Subtotal())*inv.VATRate + 0.5)
}

func (inv *Invoice) Total() int {
	return inv.Subtotal() + inv.VAT()
}

func (inv *Invoice) HTML() string {
	var b strings.Builder
	fmt.Fprintf(&b, "<h1>Invoice %s</h1>\n", html.EscapeString(inv.Number))
	fmt.Fprintf(&b, "<p>Bill to: %s</p>\n<table>\n", html.EscapeString(inv.Customer))
	for _, it := range inv.Items {
		fmt.Fprintf(&b, "  <tr><td>%s</td><td>%d</td><td>%s</td></tr>\n",
			html.EscapeString(it.Description), it.Quantity, pounds(it.Quantity*it.UnitPence))
	}
	fmt.Fprintf(&b, "</table>\n<p>Subtotal: %s</p>\n", pounds(inv.Subtotal()))
	fmt.Fprintf(&b, "<p>VAT: %s</p>\n", pounds(inv.VAT()))
	fmt.Fprintf(&b, "<p><strong>Total: %s</strong></p>\n", pounds(inv.Total()))
	return b.String()
}

func (inv *Invoice) Save(dir string) error {
	f, err := os.Create(filepath.Join(dir, inv.Number+".json"))
	if err != nil {
		return err
	}
	defer f.Close()
	enc := json.NewEncoder(f)
	enc.SetIndent("", "  ")
	return enc.Encode(inv)
}

func pounds(pence int) string {
	return fmt.Sprintf("£%d.%02d", pence/100, pence%100)
}

func main() {
	inv := &Invoice{
		Number:   "INV-0042",
		Customer: "Acme & Sons",
		VATRate:  0.20,
		Items: []LineItem{
			{Description: "Widget", Quantity: 3, UnitPence: 1250},
			{Description: "Gadget <large>", Quantity: 1, UnitPence: 4999},
		},
	}

	fmt.Print(inv.HTML())

	dir, err := os.MkdirTemp("", "invoices")
	if err != nil {
		fmt.Println("error:", err)
		return
	}
	defer os.RemoveAll(dir)
	if err := inv.Save(dir); err != nil {
		fmt.Println("error:", err)
		return
	}
	saved, err := os.ReadFile(filepath.Join(dir, inv.Number+".json"))
	if err != nil {
		fmt.Println("error:", err)
		return
	}
	fmt.Printf("saved %s.json:\n%s", inv.Number, saved)
}
