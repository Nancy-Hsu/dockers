FROM ubuntu
RUN apt-get update
RUN apt-get install -y apache2
RUN apt-get install -y apache2-utils
RUN apt-get clean
WORKDIR /var/www/html
COPY /html/. .
EXPOSE 80
CMD ["apache2ctl", "-D", "FOREGROUND"]