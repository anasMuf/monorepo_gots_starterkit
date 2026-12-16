package config

import (
	"api/model"

	"gorm.io/gorm"
)

// MigrateLegacyUsers menyelaraskan tabel users versi lama (kolom name,
// password_hash) dengan model User saat ini. Dijalankan sebelum AutoMigrate
// agar kolom NOT NULL baru bisa ditambahkan ke tabel yang sudah berisi data.
func MigrateLegacyUsers(db *gorm.DB) error {
	m := db.Migrator()
	if !m.HasTable(&model.User{}) {
		return nil
	}

	hasName := m.HasColumn(&model.User{}, "name")
	hasPasswordHash := m.HasColumn(&model.User{}, "password_hash")
	if !hasName && !hasPasswordHash {
		return nil
	}

	statements := []string{
		"ALTER TABLE users ADD COLUMN IF NOT EXISTS full_name varchar(100)",
		"ALTER TABLE users ADD COLUMN IF NOT EXISTS username varchar(50)",
		"ALTER TABLE users ADD COLUMN IF NOT EXISTS password varchar(100)",
		"ALTER TABLE users ADD COLUMN IF NOT EXISTS phone varchar(15) NOT NULL DEFAULT ''",
		"ALTER TABLE users ADD COLUMN IF NOT EXISTS address text NOT NULL DEFAULT ''",
		"ALTER TABLE users ADD COLUMN IF NOT EXISTS role varchar(20) NOT NULL DEFAULT 'customer'",
		"ALTER TABLE users ADD COLUMN IF NOT EXISTS deposit decimal(15,2) DEFAULT 0",
	}

	if hasName {
		statements = append(statements,
			"UPDATE users SET full_name = COALESCE(NULLIF(full_name, ''), NULLIF(name, ''), email, 'User') WHERE full_name IS NULL OR full_name = ''",
		)
	} else {
		statements = append(statements,
			"UPDATE users SET full_name = COALESCE(NULLIF(full_name, ''), email, 'User') WHERE full_name IS NULL OR full_name = ''",
		)
	}

	statements = append(statements,
		"UPDATE users SET username = LEFT(COALESCE(NULLIF(split_part(email, '@', 1), ''), 'user'), 35) || '_' || id WHERE username IS NULL OR username = ''",
	)

	if hasPasswordHash {
		statements = append(statements,
			"UPDATE users SET password = password_hash WHERE (password IS NULL OR password = '') AND password_hash IS NOT NULL",
		)
	}

	statements = append(statements,
		"ALTER TABLE users ALTER COLUMN full_name SET NOT NULL",
		"ALTER TABLE users ALTER COLUMN username SET NOT NULL",
		"ALTER TABLE users ALTER COLUMN password SET NOT NULL",
		"ALTER TABLE users DROP COLUMN IF EXISTS name",
		"ALTER TABLE users DROP COLUMN IF EXISTS password_hash",
	)

	for _, query := range statements {
		if err := db.Exec(query).Error; err != nil {
			return err
		}
	}

	return nil
}
