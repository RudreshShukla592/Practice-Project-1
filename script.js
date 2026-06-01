var t1 = gsap.timeline()


t1.to("#page1",{
    y:"100vh",
    scale:0.6,
    duration:0,

})
t1.to("#page1",{
    y:"25vh",
    duration : 1,
    delay : 1,


})
t1.to("#page1",{
    y:"0vh",
    rotate:360,
    scale:1,
    duration:0.6,
    delay:0.5,
})