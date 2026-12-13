package main

import (
	"encoding/json"
	"errors"
	"os"
	"sync"
)

var ErrNotFound = errors.New("not found")

type User struct {
	ID        string
	FirstName string
	Email     string
}

type Order struct {
	ID        string
	UserID    string
	Pence     int
	Cancelled bool
}

// Store is the application's data access layer.
type Store interface {
	GetUser(id string) (User, error)
	ListUsers() ([]User, error)
	CreateUser(u User) error
	UpdateUser(u User) error
	DeleteUser(id string) error
	ListOrders(userID string) ([]Order, error)
	CreateOrder(o Order) error
	CancelOrder(id string) error
	Backup(path string) error
	Migrate() error
}

type memStore struct {
	mu     sync.Mutex
	users  map[string]User
	orders map[string]Order
}

func newMemStore() *memStore {
	return &memStore{users: map[string]User{}, orders: map[string]Order{}}
}

func (m *memStore) GetUser(id string) (User, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	u, ok := m.users[id]
	if !ok {
		return User{}, ErrNotFound
	}
	return u, nil
}

func (m *memStore) ListUsers() ([]User, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	out := make([]User, 0, len(m.users))
	for _, u := range m.users {
		out = append(out, u)
	}
	return out, nil
}

func (m *memStore) CreateUser(u User) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	if _, ok := m.users[u.ID]; ok {
		return errors.New("user exists")
	}
	m.users[u.ID] = u
	return nil
}

func (m *memStore) UpdateUser(u User) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	if _, ok := m.users[u.ID]; !ok {
		return ErrNotFound
	}
	m.users[u.ID] = u
	return nil
}

func (m *memStore) DeleteUser(id string) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	delete(m.users, id)
	return nil
}

func (m *memStore) ListOrders(userID string) ([]Order, error) {
	m.mu.Lock()
	defer m.mu.Unlock()
	var out []Order
	for _, o := range m.orders {
		if o.UserID == userID {
			out = append(out, o)
		}
	}
	return out, nil
}

func (m *memStore) CreateOrder(o Order) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	m.orders[o.ID] = o
	return nil
}

func (m *memStore) CancelOrder(id string) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	o, ok := m.orders[id]
	if !ok {
		return ErrNotFound
	}
	o.Cancelled = true
	m.orders[id] = o
	return nil
}

func (m *memStore) Backup(path string) error {
	m.mu.Lock()
	defer m.mu.Unlock()
	b, err := json.Marshal(struct {
		Users  map[string]User
		Orders map[string]Order
	}{m.users, m.orders})
	if err != nil {
		return err
	}
	return os.WriteFile(path, b, 0o600)
}

func (m *memStore) Migrate() error { return nil }
