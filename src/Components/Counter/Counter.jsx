import CountUpModule from "react-countup"
import "./Counter.css"

const CountUp = CountUpModule.default ?? CountUpModule

function Counter() {

    const counterData = [
        { number: 1232, title: "Students"},
        { number: 64, title: "Courses"},
        { number: 42, title: "Events"},
        { number: 24, title: "Trainers"}

    ]
    return (
        <section className="counter-section">
            <div className="counter-container">

                {counterData.map((item) => (
                    <div className="counter-box" key={item.title}>

                        <h2 data-aos='fade-up' data-aos-delay='100'>
                            <CountUp 
                                start={0}
                                end={item.number}
                                duration={2}
                                separator=""
                                enableScrollSpy
                                scrollSpyOnce
                            />
                        </h2 >

                        <p data-aos='fade-up' data-aos-delay='200'>{item.title}</p>

                    </div>
                ))}
            </div>
        </section>
    )
}

export default Counter