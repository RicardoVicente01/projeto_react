'use client'

export default function demoPage(){

    const name = "Ricardo"
    const info = <h2>Isto é JSX = HTML com JS {name}</h2>

    return(
        <>
            <h1>Demo de React</h1>
            {info}

            <p>Página feita pelo {name}</p>
            <p>Viva o React</p>
            <button
                className="bg-green-500 p-2"
                onClick={()=>alert("Viva")}></button>
        </>
    )
}