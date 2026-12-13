package main

import (
	"encoding/csv"
	"encoding/json"
	"fmt"
	"os"
	"strconv"
)

type Product struct {
	SKU          string
	Name         string
	PricePence   int
	CostPence    int
	Stock        int
	Discontinued bool
}

// CanSell reports whether qty units can be sold right now.
func (p Product) CanSell(qty int) bool {
	return !p.Discontinued && qty > 0 && qty <= p.Stock
}

// MarginPercent returns gross margin as a percentage of the selling price.
func (p Product) MarginPercent() float64 {
	if p.PricePence == 0 {
		return 0
	}
	return float64(p.PricePence-p.CostPence) / float64(p.PricePence) * 100
}

// MarshalJSON produces the shape expected by the public catalogue API (v2).
func (p Product) MarshalJSON() ([]byte, error) {
	availability := "in_stock"
	switch {
	case p.Discontinued:
		availability = "discontinued"
	case p.Stock == 0:
		availability = "out_of_stock"
	case p.Stock < 5:
		availability = "low_stock"
	}
	return json.Marshal(map[string]any{
		"id":           p.SKU,
		"title":        p.Name,
		"price":        fmt.Sprintf("£%d.%02d", p.PricePence/100, p.PricePence%100),
		"availability": availability,
	})
}

// CSVRecord returns the product as a row of the monthly margin spreadsheet.
func (p Product) CSVRecord() []string {
	return []string{
		p.SKU,
		strconv.Itoa(p.CostPence),
		strconv.Itoa(p.PricePence),
		strconv.FormatFloat(p.MarginPercent(), 'f', 1, 64),
		strconv.Itoa(p.Stock * p.CostPence),
	}
}

func main() {
	products := []Product{
		{SKU: "MUG-01", Name: "Gopher mug", PricePence: 1299, CostPence: 420, Stock: 3},
		{SKU: "TEE-02", Name: "Gopher tee", PricePence: 2000, CostPence: 900, Stock: 40},
		{SKU: "CAP-03", Name: "Gopher cap", PricePence: 1500, CostPence: 600, Discontinued: true},
	}

	fmt.Println("catalogue API:")
	enc := json.NewEncoder(os.Stdout)
	for _, p := range products {
		enc.Encode(p)
	}

	fmt.Println("margin report:")
	w := csv.NewWriter(os.Stdout)
	w.Write([]string{"sku", "cost_pence", "price_pence", "margin_pct", "stock_value_pence"})
	for _, p := range products {
		w.Write(p.CSVRecord())
	}
	w.Flush()

	fmt.Println("can sell 4 mugs:", products[0].CanSell(4))
}
