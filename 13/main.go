package main

import (
	"fmt"
	"time"
)

type Shift struct {
	Start        time.Time
	End          time.Time
	BreakMinutes int
}

type Timesheet struct {
	Employee string
	Shifts   []Shift
}

// workedMinutes returns the time worked across all shifts. Breaks shorter
// than 20 minutes count as working time.
func (t Timesheet) workedMinutes() int {
	total := 0
	for _, s := range t.Shifts {
		mins := int(s.End.Sub(s.Start).Minutes())
		if s.BreakMinutes >= 20 {
			mins -= s.BreakMinutes
		}
		total += mins
	}
	return total
}

// GrossPayPence returns gross pay for the timesheet at the given hourly rate.
func (t Timesheet) GrossPayPence(hourlyRatePence int) int {
	return t.workedMinutes() * hourlyRatePence / 60
}

// Utilisation returns time spent working as a fraction of rostered time.
func (t Timesheet) Utilisation(rosteredMinutes int) float64 {
	if rosteredMinutes == 0 {
		return 0
	}
	return float64(t.workedMinutes()) / float64(rosteredMinutes)
}

func main() {
	day := time.Date(2026, 3, 2, 0, 0, 0, 0, time.UTC)
	at := func(h, m int) time.Time { return day.Add(time.Duration(h)*time.Hour + time.Duration(m)*time.Minute) }

	ts := Timesheet{
		Employee: "Sam",
		Shifts: []Shift{
			{Start: at(9, 0), End: at(13, 0), BreakMinutes: 15},
			{Start: at(14, 0), End: at(18, 0), BreakMinutes: 30},
		},
	}

	fmt.Printf("%s gross pay: £%.2f\n", ts.Employee, float64(ts.GrossPayPence(1250))/100)
	fmt.Printf("%s utilisation: %.0f%%\n", ts.Employee, ts.Utilisation(8*60)*100)
}
