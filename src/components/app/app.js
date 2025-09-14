
import { Component } from 'react'

import AppInfo from '../app-info/app-info'
import SearchPanel from '../search-panel/search-panel'
import AppFilter from '../app-filter/app-filter'
import EmployersList from '../employers-list/employers-list'
import EmployersAdd from '../employers-add/employers-add'


import './app.css'

class App extends Component {
    constructor(props) {
        super(props)
        this.state = {
            data: [
                { name: 'Kim', salary: 5000, increase: true, rise: false, id: 1 },
                { name: 'Bon', salary: 1000, increase: false, rise: true, id: 2 },
                { name: 'Mary', salary: 2000, increase: false, rise: false, id: 3 }
            ]
        }
        this.maxId = 4
    }

    deleted = (id) => {
        this.setState(({ data }) => ({
            data: data.filter(item => item.id !== id)
        }))

    }

    onAdd = (name, salary) => {
        const newObj = {
            name,
            salary,
            id: this.maxId++
        }
        this.setState(({ data }) => {
            const newArr = [...data, newObj]
            return { data: newArr }
        })
    }

    onIncrease = (id) => {

        console.log(`increase ${id}`);
    }

    onRise = (id) => {
        console.log(`rise ${id}`);
    }

    render() {
        return (
            <div className="app" >
                <AppInfo />
                <div className="search-panel">
                    <SearchPanel />
                    <AppFilter />
                </div>
                <EmployersList
                    data={this.state.data}
                    deleted={this.deleted}
                    propIncrease={this.onIncrease}
                    propRise={this.onRise}
                />
                <EmployersAdd onAdd={this.onAdd} />
            </div>
        )
    }
}

export default App