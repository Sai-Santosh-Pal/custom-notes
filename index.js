coaching = localStorage.getItem('coaching')
school = localStorage.getItem('school')
hackclub = localStorage.getItem('hackclub')
others = localStorage.getItem('others')

c = document.getElementById('coaching')
s = document.getElementById('school')
h = document.getElementById('hackclub')
o = document.getElementById('others')

c.value = coaching
s.value = school
h.value = hackclub
o.value = others

function save() {
    c = document.getElementById('coaching')
    s = document.getElementById('school')
    h = document.getElementById('hackclub')
    o = document.getElementById('others')
    localStorage.setItem('coaching', c.value)
    localStorage.setItem('school', s.value)
    localStorage.setItem('hackclub', h.value)
    localStorage.setItem('others', o.value)
}