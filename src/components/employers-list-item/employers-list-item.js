


import './employers-list-item.css'

const EmployersListItem = (props) => {

    // increaseOn = () => {
    //     this.setState(state => ({
    //         increase: !state.increase
    //     }))
    // }

    // overSalary = () => {
    //     this.setState(state => ({
    //         like: !state.like
    //     }))
    // }





    const { name, salary, onIncrease, onRise } = props

    let classNames = 'list-group-item d-flex justify-content-between'

    if (props.increase) {
        classNames += ' increase'
    }

    if (props.rise) {
        classNames += ' like'
    }

    return (
        <li className={classNames}>
            <span onClick={onRise} className="list-group-item-label">{name}</span>
            <input type="text" className="list-group-item-input" defaultValue={salary + '$'} />
            <div className='d-flex justify-content-center align-items-center'>
                <button
                    onClick={onIncrease}
                    type="button"
                    className="btn-cookie btn-sm ">
                    <i className="fas fa-cookie"></i>
                </button>

                <button
                    onClick={props.deleted}
                    type="button"
                    className="btn-trash btn-sm ">
                    <i className="fas fa-trash"></i>
                </button>
                <i className="fas fa-star"></i>
            </div>
        </li>
    )

}

export default EmployersListItem
