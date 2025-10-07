import React, {useEffect, useRef} from "react";

const App = () => {
    const canvasRef = useRef(null); // just null, no type annotation
    const contextRef = useRef(null);

    const draw = e => {
        const canvas = canvasRef.current;
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const context = contextRef.current;

        context.globalCompositeOperation = "source-over";
        context.strokeStyle = "#ffff10";
        context.lineWidth = 3;

        context.lineTo(x, y);
        context.stroke();
    }

    useEffect(() => {

        const canvas = canvasRef.current;

        canvas.width = 400;
        canvas.height = 200;

        const context = canvas.getContext("2d");
        context.lineWidth = 3;
        context.lineCap = "round";
        contextRef.current = context;

        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, canvas.width, canvas.height);



    },[])




    return (
        <div>
            <p>Hello world</p>
            <canvas
                ref={canvasRef}
                onMouseMove={draw}
            />
        </div>
    );
};

export default App;
