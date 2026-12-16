FROM golang:1.26-alpine AS dev

RUN apk add --no-cache git tzdata \
	&& go install github.com/air-verse/air@v1.67.7

WORKDIR /repo/apps/api
COPY apps/api/go.mod apps/api/go.sum ./
RUN go mod download

EXPOSE 8080
CMD ["air", "-c", ".air.toml"]

FROM golang:1.25-alpine AS build

WORKDIR /src
COPY apps/api/go.mod apps/api/go.sum ./
RUN go mod download

COPY apps/api/. .
RUN CGO_ENABLED=0 GOOS=linux go build -o /out/api .

FROM alpine:3.22

RUN apk add --no-cache ca-certificates tzdata \
	&& adduser -D -u 10001 app

WORKDIR /app
COPY --from=build /out/api /app/api

USER app
EXPOSE 8080

CMD ["/app/api"]
