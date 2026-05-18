const api = 'http://localhost:5000/employees';


// LOAD employees
async function getEmployees(){

    const response = await fetch(api);

    const data = await response.json();

    const table = document.getElementById('employeeTable');

    table.innerHTML = '';

    data.forEach(emp => {

        table.innerHTML += `
            <tr>

                <td>${emp.id}</td>

                <td>${emp.name}</td>

                <td>${emp.email}</td>

                <td>${emp.department}</td>

                <td>${emp.salary}</td>

                <td>

                    <button onclick="deleteEmployee(${emp.id})">
                        Delete
                    </button>

                </td>

            </tr>
        `;
    });
}


// ADD employee
async function addEmployee(){

    const name = document.getElementById('name').value;

    const email = document.getElementById('email').value;

    const department = document.getElementById('department').value;

    const salary = document.getElementById('salary').value;

    await fetch(api, {

        method: 'POST',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify({
            name,
            email,
            department,
            salary
        })
    });

    getEmployees();
}


// DELETE employee
async function deleteEmployee(id){

    await fetch(`${api}/${id}`, {

        method: 'DELETE'
    });

    getEmployees();
}


getEmployees();