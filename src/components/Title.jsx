import Content from './Content.jsx';

export default function Title(){

    return(
        <>
            <div className="content">
                <div className='greetings'>
                    <h1> TO-DO List</h1>
                </div>
                <div className="content-list">
                    <p> <u><b> Feeling in-organize? </b></u></p>
                    <p>Try this simple To-Do List site!</p>
                    <p> Create - Delete Task in real-time!</p>
                </div>
            </div>
            <Content />
        </>
    );

}