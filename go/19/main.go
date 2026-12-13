package main

import "fmt"

type Job struct {
	ID   int
	Name string
}

// Queue holds jobs waiting to run. Pop returns jobs in the order they were
// pushed, and reports false when the queue is empty.
type Queue interface {
	Push(Job)
	Pop() (Job, bool)
	Len() int
}

type sliceQueue struct {
	jobs []Job
}

func (q *sliceQueue) Push(j Job) { q.jobs = append(q.jobs, j) }
func (q *sliceQueue) Len() int   { return len(q.jobs) }

func (q *sliceQueue) Pop() (Job, bool) {
	if len(q.jobs) == 0 {
		return Job{}, false
	}
	j := q.jobs[0]
	q.jobs = q.jobs[1:]
	return j, true
}

// pooledQueue reuses its backing array. Pop takes from the tail, so the
// array never has to be shifted or reallocated.
type pooledQueue struct {
	jobs []Job
}

func (q *pooledQueue) Push(j Job) { q.jobs = append(q.jobs, j) }
func (q *pooledQueue) Len() int   { return len(q.jobs) }

func (q *pooledQueue) Pop() (Job, bool) {
	if len(q.jobs) == 0 {
		return Job{}, false
	}
	j := q.jobs[len(q.jobs)-1]
	q.jobs = q.jobs[:len(q.jobs)-1]
	return j, true
}

// runMigrations queues schema migrations and applies them.
func runMigrations(q Queue) {
	q.Push(Job{1, "create table customers"})
	q.Push(Job{2, "add column customers.email"})
	q.Push(Job{3, "backfill customers.email from legacy table"})
	q.Push(Job{4, "add unique index on customers.email"})

	for q.Len() > 0 {
		j, _ := q.Pop()
		fmt.Printf("  applying %d: %s\n", j.ID, j.Name)
	}
}

func main() {
	fmt.Println("sliceQueue:")
	runMigrations(&sliceQueue{})
	fmt.Println("pooledQueue:")
	runMigrations(&pooledQueue{})
}
