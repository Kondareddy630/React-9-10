
import React, { useEffect, useState } from 'react';

function Buttonevents() {

    const [count, setCount] = useState(0);

    const [zoom, setZoom] = useState({
        width: "100px",
        height: "100px"
    });

    function sayIncrement() {
        setCount((count) => count + 1);
    }

    function sayDecrement() {
        setCount((count) => count > 1 ? count - 1 : 1);
    }

    function zoomImage() {
        setZoom({
            width: "400px",
            height: "400px",
            transition: "all linear 1s"
        });
    }

    useEffect(() => {

        const mycontext = (e) => {
            e.preventDefault();
            alert("Right Click not allowed!!");
        };

        

        document.addEventListener("contextmenu", mycontext);
           

        // Cleanup function
        return () => {
            document.removeEventListener("contextmenu", mycontext);
        };

     

    }, []);

    return (
        <div className="container mt-5">

            <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Voluptatem earum amet nobis temporibus dignissimos.
            </p>

            <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Voluptatem earum amet nobis temporibus dignissimos.
            </p>

            <img
                src="images/food10.jpg"
                style={zoom}
                onDoubleClick={zoomImage}
                alt="Food"
            />

            <h2>{count}</h2>

            <button
                className="btn btn-danger m-1"
                onClick={sayIncrement}
            >
                Increment
            </button>

            <button
                className="btn btn-success m-1"
                onClick={sayDecrement}
            >
                Decrement
            </button>

        </div>
    );
}

export default Buttonevents;
