
import EmployersListItem from '../employers-list-item/employers-list-item'

import './employers-list.css'

const EmployersList = ({ data, deleted, propIncrease, propRise }) => {
    const elements = data.map(item => {
        const { id, ...other } = item
        return <EmployersListItem
            {...other}
            key={id}
            deleted={() => deleted(id)}
            onIncrease={() => propIncrease(id)}
            onRise={() => propRise(id)}

        />
    })
    return (
        <ul className='app-list list-group'>
            {elements}
        </ul>
    )
}

export default EmployersList