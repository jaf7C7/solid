package main

import "fmt"

type Customer struct {
	Name string
	Tier string
}

// discountPence returns the discount for an order of the given value.
func discountPence(c Customer, orderPence int) int {
	switch c.Tier {
	case "standard":
		return 0
	case "silver":
		return orderPence * 5 / 100
	case "gold":
		if orderPence >= 5000 {
			return orderPence * 15 / 100
		}
		return orderPence * 10 / 100
	case "staff":
		return orderPence * 30 / 100
	default:
		return 0
	}
}

// loyaltyPoints returns the points earned for an order after discounts.
func loyaltyPoints(c Customer, paidPence int) int {
	switch c.Tier {
	case "standard":
		return paidPence / 100
	case "silver":
		return paidPence * 2 / 100
	case "gold":
		return paidPence * 3 / 100
	default:
		return 0
	}
}

func checkout(c Customer, orderPence int) {
	d := discountPence(c, orderPence)
	paid := orderPence - d
	fmt.Printf("%-6s %-8s order £%6.2f  discount £%5.2f  paid £%6.2f  points %d\n",
		c.Name, c.Tier, float64(orderPence)/100, float64(d)/100, float64(paid)/100, loyaltyPoints(c, paid))
}

func main() {
	customers := []Customer{
		{"Ann", "standard"},
		{"Bob", "silver"},
		{"Cat", "gold"},
		{"Dev", "staff"},
	}
	for _, c := range customers {
		checkout(c, 8000)
	}
}
