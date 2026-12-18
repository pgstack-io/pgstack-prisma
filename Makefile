.PHONY: install build publish deprecate unpublish test

install:
	pnpm install

build:
	pnpm run build

publish: build
	npm publish --access public

deprecate:
	npm deprecate "@bemi-db/prisma" "This package has been renamed to @pgstack-io/prisma. Please install @pgstack-io/prisma instead."

unpublish:
	@test -n "$(VERSION)" || (echo "Usage: make unpublish VERSION=x.y.z" && exit 1)
	npm unpublish @bemi-db/prisma@$(VERSION) --force

test:
	pnpm run test
