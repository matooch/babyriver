import { Rive, Fit, Layout, ViewModelInstance, decodeImage } from "@rive-app/webgl2";


class RiveElement
{
    constructor(path, _canvas, stateMachine = "State Machine 1")
    {
        this.canvas = document.getElementById(_canvas);
        this.cluster = new Rive({
            src: path,   // your .riv file path
            canvas: this.canvas,
            autoplay: true,
            stateMachines: stateMachine,
            autoBind: true,

            onLoad : () => {
                this.vmi = this.cluster.viewModelInstance;
            },

        });
    }

    getBoolean(parameter)
    {
        if(!this.vmi) return null;
        const _bool = this.vmi.boolean(parameter);
        return _bool.value;
    }
    setBoolean(parameter, value)
    {
        if(!this.vmi) return null;
        const _bool = this.vmi.boolean(parameter);
        _bool.value = value;
    }

    getNumber(parameter)
    {
        if(!this.vmi) return null;
        const _num = this.vmi.number(parameter);
        return _num.value;
    }
    setNumber(parameter, value)
    {
        if(!this.vmi) return null;
        const _num = this.vmi.number(parameter);
        _num.value = value;
    }

    getString(parameter)
    {
        if(!this.vmi) return null;
        const _string = this.vmi.string(parameter);
        return _string.value;
    }
    setString(parameter, value)
    {
        if(!this.vmi) return null;
        const _string = this.vmi.string(parameter);
        _string.value = value;
    }

}
export{RiveElement}