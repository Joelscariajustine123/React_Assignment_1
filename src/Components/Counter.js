import React,{Component} from 'react';
import '../CSS/Counter.css';
class Counter extends Component{
    constructor(){
        super();
        this.state={
            counter:0
        }
    }
    Increment(){
        this.setState({
            counter:this.state.counter+1
        })
    }   
    Decrement(){
        if(this.state.counter>0){
            this.setState({
                counter:this.state.counter-1
            })
        }
        else{
            this.setState({
                counter:0
            })
        }
    }

    render(){
        return(
            <div>
                <h1>Class Component</h1>
                <div className='counter'>
                    
                    <button onClick={()=>this.Decrement()}>-</button>
                    <h1>{this.state.counter}</h1>
                    <button onClick={()=>this.Increment()}>+</button>
                    <br></br>
                </div>
            </div>
        )
    }
}
export default Counter;