const bits = len * Math.log2(pool);

const tier = bits < 30 ? 1
           : bits < 50 ? 2
           : bits <70 ? 3
           : 4;

tl.tweenTo(MARK[tier], {
    duration: .9,
    ease: 'power2.inOut'
});