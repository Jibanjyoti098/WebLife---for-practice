import React from 'react'
import { useState } from 'react';
export default function File() {

    let [file, setFile] = useState();

    function Handlefile(e) {
        let f = e.target.files[0];
        // console.log(file);
        let url = URL.createObjectURL(f);
        console.log(url);

        setFile(url);
    }

    return (
        <form action="">
            <div>
                <input type="file" onChange={Handlefile} />

                <div>
                    <img src={file} alt="ironman" />
                </div>
                <iframe width="560" height="315" src="https://www.youtube.com/embed/NW6Dgax2d6I?si=Zaer_HLeXsZy_SGE" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
            </div>
        </form>
    )
}

