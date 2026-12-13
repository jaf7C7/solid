package main

import (
	"encoding/csv"
	"encoding/json"
	"fmt"
	"io"
	"os"
	"strconv"
	"strings"
)

type Row struct {
	Name    string `json:"name"`
	Email   string `json:"email"`
	Signups int    `json:"signups"`
}

// ContentType returns the MIME type to send with an export.
func ContentType(format string) string {
	switch format {
	case "csv":
		return "text/csv"
	case "json":
		return "application/json"
	case "tsv":
		return "text/tab-separated-values"
	default:
		return "application/octet-stream"
	}
}

// Export writes rows to w in the requested format.
func Export(w io.Writer, rows []Row, format string) error {
	switch format {
	case "csv":
		cw := csv.NewWriter(w)
		cw.Write([]string{"name", "email", "signups"})
		for _, r := range rows {
			cw.Write([]string{r.Name, r.Email, strconv.Itoa(r.Signups)})
		}
		cw.Flush()
		return cw.Error()
	case "json":
		enc := json.NewEncoder(w)
		enc.SetIndent("", "  ")
		return enc.Encode(rows)
	case "tsv":
		fmt.Fprintln(w, "name\temail\tsignups")
		for _, r := range rows {
			name := strings.ReplaceAll(r.Name, "\t", " ")
			if _, err := fmt.Fprintf(w, "%s\t%s\t%d\n", name, r.Email, r.Signups); err != nil {
				return err
			}
		}
		return nil
	default:
		return fmt.Errorf("unsupported export format %q", format)
	}
}

func main() {
	rows := []Row{
		{Name: "Ada Lovelace", Email: "ada@example.com", Signups: 12},
		{Name: "Alan Turing", Email: "alan@example.com", Signups: 7},
	}
	for _, format := range []string{"csv", "json", "tsv", "xlsx"} {
		fmt.Printf("--- %s (%s)\n", format, ContentType(format))
		if err := Export(os.Stdout, rows, format); err != nil {
			fmt.Println("error:", err)
		}
	}
}
