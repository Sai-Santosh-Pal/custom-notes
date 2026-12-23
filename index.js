coaching = localStorage.getItem('coaching')
school = localStorage.getItem('school')
hackclub = localStorage.getItem('hackclub')
others = localStorage.getItem('others')
mode = localStorage.getItem('mode')

c = document.getElementById('coaching')
s = document.getElementById('school')
h = document.getElementById('hackclub')
o = document.getElementById('others')
body = document.getElementById('body')

if (mode === 'light') {
    body.classList.remove('inverted')
}
else {
    body.classList.add('inverted')
}

c.value = coaching
s.value = school
h.value = hackclub
o.value = others

function toggleMode() {
    body = document.getElementById('body')
    if (body.classList.contains('inverted')) {
        body.classList.remove('inverted')
        localStorage.setItem('mode', 'light')
    }
    else {
        body.classList.add('inverted')
        localStorage.setItem('mode', 'night')
    }
}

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