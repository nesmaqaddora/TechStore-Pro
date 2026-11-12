build:
	docker build -t techstore-pro .

run:
	docker run -p 3000:3000 --name techstore-container techstore-pro

stop:
	docker stop techstore-container
	docker rm techstore-container