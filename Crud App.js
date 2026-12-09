document.addEventListener('DOMContentLoaded',()=>{
    let cars=[
        {id:1,brand:"Audi",image:'https://plus.unsplash.com/premium_photo-1737182592549-0c83f93e2903?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bHV4dXJ5JTIwY2FyfGVufDB8fDB8fHww',price:2000,qty:3},
        {id:2,brand:"Polo",image:'https://plus.unsplash.com/premium_photo-1737182592549-0c83f93e2903?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bHV4dXJ5JTIwY2FyfGVufDB8fDB8fHww',price:3000,qty:4},
        {id:3,brand:"Thar",image:'https://plus.unsplash.com/premium_photo-1737182592549-0c83f93e2903?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bHV4dXJ5JTIwY2FyfGVufDB8fDB8fHww',price:4000,qty:2},
        {id:4,brand:"Bmw",image:'https://plus.unsplash.com/premium_photo-1737182592549-0c83f93e2903?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bHV4dXJ5JTIwY2FyfGVufDB8fDB8fHww',price:5000,qty:1},
        {id:5,brand:"Kia",image:'https://plus.unsplash.com/premium_photo-1737182592549-0c83f93e2903?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bHV4dXJ5JTIwY2FyfGVufDB8fDB8fHww',price:6000,qty:6},
    ]
    function renderCars(){
        const root=document.getElementById('root')
        const search=document.getElementById('search').value.toLowerCase()
        const filterData=cars.filter(car=>car.brand.toLowerCase().includes(search))
        root.innerHTML=filterData.map((item,index)=>{
            return(
                `
                <tr>
                <td>${item.id}</td>
                <td>${item.brand}</td>
                <td><img src="${item.image}" width="50px" height="50px"/></td>
                <td>&#8377;${item.price}</td>
                <td>
                <i class="fa-solid fa-minus" data-index="${index}" data-action="decrement"></i>
                  ${item.qty}
                <i class="fa-solid fa-plus" data-index="${index}" data-action="increment"></i>
                </td>
                <td>&#8377;${(item.price * item.qty).toFixed(3)}</td>
                <td>
                    <i class="fa-solid fa-pen-to-square text-primary"
                    data-index="${index}"
                    data-action="edit"></i>
                </td>
                <td>
                    <i class="fa-solid fa-trash text-danger"
                    data-index="${index}"
                    data-action="delete"></i>
                </td>
                </tr>
                `
            )
        }).join('')
        grandTotal(filterData)
    }

    renderCars()

    document.getElementById('root').addEventListener('click',(e)=>{
        const target=e.target
        const index=target.dataset.index
        const action=target.dataset.action

        if(action==='increment'){
            cars[index].qty++
        }else if(action==='decrement'&&cars[index].qty>0){
            cars[index].qty--
        }else if(action==="delete"){
            cars.splice(index,1)
        }else if(action==="edit"){

            const car=cars[index]

            document.getElementById('carBrand').value=car.brand
            document.getElementById('carImage').value=car.image
            document.getElementById('carPrice').value=car.price
            document.getElementById('carQty').value=car.qty

            document.getElementById('carForm').dataset.editIndex=index

            document.querySelector(
                '#carForm button[type="submit"]'
            ).textContent="Update"

            const modal=new bootstrap.Modal(
                document.getElementById('exampleModal')
            )

            modal.show()
        }

        renderCars()

    })

    function grandTotal(filterData){
        const total=filterData.reduce((sum,car)=>sum+car.price*car.qty,0)
        document.getElementById('total').innerHTML=`&#8377;${(total).toFixed(2)}`
    }

    document.getElementById('search').addEventListener('input',()=>{
        renderCars()
    })

    function addCar(brand,image,price,qty){
        const newCar={
            id:cars.length?cars[cars.length-1].id+1:1,
            brand,
            image,
            price:parseFloat(price),
            qty:parseInt(qty)
        }
        cars.push(newCar)
    }

    document.getElementById('carForm').addEventListener('submit',(e)=>{
        e.preventDefault()
        const brand=document.getElementById('carBrand').value
        const image=document.getElementById('carImage').value
        const price=document.getElementById('carPrice').value
        const qty=document.getElementById('carQty').value
        const editIndex=document.getElementById('carForm').dataset.editIndex
        if(brand&&image&&price&&qty){
            if(editIndex!==undefined){

                cars[editIndex].brand=brand
                cars[editIndex].image=image
                cars[editIndex].price=parseFloat(price)
                cars[editIndex].qty=parseInt(qty)

                document.querySelector(
                    '#carForm button[type="submit"]'
                ).textContent="Submit"

            }else{
                addCar(brand,image,price,qty)

            }

        }

        renderCars()

    })

})