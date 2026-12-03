'use client'

import useSWR from 'swr'

const fetcher = (url: string)=> {
    return fetch (url)
        .then(res=> res.json())
}

export default function funnyPage(){

    const url= 'https://jokes.pw.deisi.ulusofona.pt/api'
    const {data, error, onLoading} = useSWR(url,)

    if (error) return <p>Ocorreu um erro</p>
    if(is Loading )
    return(
        <>
            <h1>Funny Jokes</h1>
        </>
    )


}