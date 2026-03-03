# tinfoil-voxtral-small-24b
[Tinfoil.sh](https://tinfoil.sh/) voxtral-small-24b transcribe test

## Run
```
npm install
cp example.env .env
export $(cat .env | xargs)

node demo.js voxtral-small-24b
>> Joe Biden, who assumed office on January 20, 2021.

node demo.js whisper-large-v3-turbo
>> Who is the president of the United States of America?
```

## License
mike@rhodey.org

MIT
