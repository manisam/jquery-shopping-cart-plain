$(document).ready(function () {
    updatePrices()
    var timeout
    $(document).on('input', 'tr input', function(){
        clearTimeout(timeout)
        timeout = setTimeout(function() {
            updatePrices()
        },1000)
    })
    $('#addItem').on('submit', function(event){
        event.preventDefault()
        var name = $(this).children('[name=name]').val()
        var price = $(this).children('[name=price]').val()
        $('tbody').append('<tr class="item">' +
        '<td class="name text">' + name + '</td>' +
        '<td class="pricePerLB"> <input class="input" type="number" value="' + price + '"/></td>' + 
        '<td class="quantity"> <input class="input" type="number" value="' + 0 + '"+/> ' +
        '<button class="btn btn-light btn-sm cancel buttons" id="cancelItem">cancel</button>' +
        '</td>' +
        '<td class="totalItemPrice text"></td>' +
        '</tr>');
        updatePrices()
        $(this).children('[name=name]').val('')
        $(this).children('[name=price]').val('')
    })
    $(document).on('click', '#cancelItem', function(event){
        event.preventDefault()
        $(this).closest('tr').remove()
        updatePrices()
    })
})

const updateItemTotals = function(elem) {
    var priceperLB = $(elem).find('.pricePerLB input').val()
    var quantity = $(elem).find('.quantity input').val()
    var totalItemPrice = priceperLB * quantity
    $(elem).children('.totalItemPrice').html(totalItemPrice)
    return totalItemPrice
}

const updatePrices = function () {
    var totalPrice = 0
    $('tbody tr').each(function (i, elem) {
        totalPrice += updateItemTotals(elem)
    })
    $('#totalCartValue').html(totalPrice)
}