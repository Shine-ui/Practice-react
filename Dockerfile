FROM node:18
COPY App.js /home/app/App.js
COPY package.json /home/app/package.json
WORKDIR /home/app/
RUN npm install
EXPOSE 3004
CMD [ "node" , "App.js" ]