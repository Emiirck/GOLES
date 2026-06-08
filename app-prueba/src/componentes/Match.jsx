import Partido from "./Partido"
import Restart from "./Restart"
import ResultText from "./ResultText"

const Match = () => {
    return (
        <section>
            <Partido />
            <ResultText />
            <Restart />
        </section>
    )
}

export default Match