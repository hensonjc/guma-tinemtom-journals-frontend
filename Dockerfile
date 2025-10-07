FROM node:22.15 as buildStage

COPY . .

RUN npm install
RUN npm run build

EXPOSE 4173

ENTRYPOINT ["npm", "run", "preview"]
