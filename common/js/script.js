$(function(){


    Splitting();

	gsap.registerPlugin(ScrollTrigger)


	//헤더 스크롤 효과
	let preScrollTop = 0;
	let preDirection = 0;
	let nextDirection = 0;

	window.addEventListener('scroll',() => {
		let nextScrollTop = window.scrollY;
		let header = document.querySelector('.header');

        if(nextScrollTop <= 0) {
            header.classList.remove('fixed');
        } else {
            header.classList.add('fixed');

            if(preScrollTop < nextScrollTop) {
                nextDirection = 1
            } else if(preScrollTop > nextScrollTop) {
                nextDirection = -1
            }
            
            if(preDirection !== nextDirection) {
                gsap.to(header, {ease:'none', duration: 0.3, yPercent: nextDirection === 1 ? -100 : 0});
            }
        }

		preScrollTop = nextScrollTop;
		preDirection = nextDirection;
	});



    //컨텐츠 효과
    let mm = gsap.matchMedia(), breakPoint1 = 1025, breakPoint2 = 768;
    
    let oriY = 100, oriX = 180, gapY = 0, gapX = 0;

    GapResize();

    window.addEventListener('resize', function () {
        GapResize();
    });

    function GapResize() {
        var winWidth = window.innerWidth || document.documentElement.clientWidth;
        if(winWidth <= 767) {
            gapY = oriY/2;
            gapX = oriX/2;
        } else {
            gapY = oriY;
            gapX = oriX;
        }
    }

	window.addEventListener("resize", ScrollTrigger.update);



    //첫 화면
    mm.add('(prefers-reduced-motion: no-preference)', () => {

        if($('#hero').length > 0 && $(window).scrollTop() < $('#hero').outerHeight()) {
            gsap.timeline({defaults: {ease:'power2.out', duration: 0.7}})
            .from('.hero_info > *', {opacity: 0, y: 30, stagger: 0.12})
            .from('.hero_win', {opacity: 0, y: 50, stagger: 0.15}, 0.3);
        }
    });



    //about
    mm.add('(prefers-reduced-motion: no-preference)', () => {

        if($('#about').length > 0) {
            gsap.timeline({
                scrollTrigger: {trigger:'#about .section_tit', start:'0% 85%', toggleActions:'play none none reverse'}
            })
            .from('#about .section_tit .char', {opacity: 0, duration: 0.4, stagger: 0.07})
            .from('.abt_list .abt_item', {opacity: 0, y: gapY/2, duration: 0.6, ease:'power2.out', stagger: 0.12}, 0.2);
        }
    });



    //skills
    mm.add({
        isDesktop: `(min-width: ${breakPoint2}px) and (prefers-reduced-motion: no-preference)`,
        isMobile: `(max-width: ${breakPoint2 - 1}px) and (prefers-reduced-motion: no-preference)`
      }, (context) => {

        let { isDesktop, isMobile } = context.conditions;

        if($('#skills').length > 0) {
            let sktl01 = gsap.timeline({
                defaults: {
                   ease:'none',
                }
            })
            .from('#skills .section_tit .char', {opacity: 0, stagger:{each:0.1}})
        
            ScrollTrigger.create({
                trigger:'#skills',
                start:'0% 100%',
                end: '0% 60%',
                animation:sktl01,
                scrub:2,
            });
    
            let sktl02 = gsap.timeline({
                defaults: {
                   ease:'none',
                }
            })
            .fromTo('.skill_list_box .line_box .line_bullet', {top:"0"}, {top: "100%"})
            .fromTo('.skill_list_box .line_box .line_blue', {height:"0"}, {height:"100%"}, '<')
        
            ScrollTrigger.create({
                trigger:'.skill_list_box',
				start:'0% 50%',
				end: '100% 50%',
                invalidateOnRefresh: true,
                animation:sktl02,
                scrub:4,
            });
    
            $('.skill_list_box .skill_list .skill_item').each(function(idx,item) {
                var skillTit = $(this).find('.skill_tit'),
                    skillInfoTit = $(this).find('.skill_info .skill_info_tit'),
                    skillInfoTxt = $(this).find('.skill_info .skill_info_txt');
        
                let sktl03 = gsap.timeline({
                    defaults: {
                        ease:"power1.inOut",
                    }
                })
                .fromTo(skillTit, {opacity:0, x: i => skillGap(i), color:"#cdcdcd"}, {opacity:1, x:0, color:"#2b2f36", duration:'0.4'})
                .fromTo(skillInfoTit, {opacity:0, x: i => skillGap(i), color:"#cdcdcd"}, {opacity:1, x:0, color:"#2b2f36", duration:'0.4', delay: 0.02}, '<')
                .fromTo(skillInfoTxt, {opacity:0, x: i => skillGap(i)}, {opacity:1, x:0, duration:'0.4', delay: 0.04}, '<')
        
                ScrollTrigger.create({
                    trigger:item,
                    start:'20% 60%',
                    end: '60% 70%',
                    animation:sktl03,
                    scrub:4,
                });
        
                function skillGap(i) {
                    if(isDesktop) {
                        i = (idx % 2) ? gapX : -gapX;
                    } else {
                        i = gapX;
                    }
                    return i;
                }
            });
        }
    });



    //experience
    mm.add('(prefers-reduced-motion: no-preference)', () => {

        if($('#experience').length > 0) {
            gsap.from('#experience .section_tit .char', {
                opacity: 0, ease:'none', stagger:{each:0.1},
                scrollTrigger: {trigger:'#experience .section_tit', start:'0% 100%', end:'0% 60%', scrub:2}
            });

            gsap.utils.toArray('.edu_list .edu_item').forEach(item => {
                gsap.from(item.children, {
                    opacity: 0, y: gapY/2, duration: 0.6, ease:'power2.out', stagger:0.1,
                    scrollTrigger: {trigger:item, start:'0% 80%', toggleActions:'play none none reverse'}
                });
            });
        }
    });



    //portfolio 페이지 표시
    let portIndex = 0, portMove = null;
    const $portSlides = $('.port_slide_wrapper .port_slide');

    $('.port_paging').html(
        `<div class="paging_dots">${$portSlides.map((i, el) => `<button type="button" aria-label="${i + 1}번째 프로젝트: ${$(el).find('.port_info_tit').text()}"></button>`).get().join('')}</div>`
    );

    function portPaging(index) {
        portIndex = index;
        $('.port_paging .paging_dots button').removeClass('on').removeAttr('aria-current')
            .eq(index).addClass('on').attr('aria-current', 'true');
    }

    portPaging(0);

    $('.port_paging').on('click', 'button', function() {
        let index = $(this).index();
        if(portMove) {
            portMove(index);
        } else {
            // 동작 줄이기 설정일 때는 효과 없이 바로 이동
            gsap.set('.port_slide_wrapper', {x: -100 * index + '%'});
            portPaging(index);
        }
    });



    //portfolio
    mm.add({
        isDesktop: `(min-width: ${breakPoint1}px) and (prefers-reduced-motion: no-preference)`,
        isTablet: `(max-width: ${breakPoint1 - 1}px) and (prefers-reduced-motion: no-preference)`
      }, (context) => {

        let { isDesktop, isTablet } = context.conditions;

        if($('#portfolio').length > 0) {
            const portBox = document.querySelector('.port_slide_box'),
                portCon = portBox.querySelector('.port_slide_container'),
                slide = portCon.querySelector('.port_slide_wrapper'),
                portSlide = slide.querySelectorAll('.port_slide');

            let potl01 = gsap.timeline({
                defaults: {
                    ease:'none',
                }
            })
            .from('#portfolio .section_tit .char', {opacity: 0, stagger:{each:0.1}})
        
            ScrollTrigger.create({
                trigger:'#portfolio .section_tit',
                start:'0% 100%',
                end: '0% 60%',
                animation:potl01,
                scrub:2,
            });

            if(isDesktop) {

                let potl02 = gsap.timeline({
                    defaults: {
                        ease:'none',
                    }
                })
                .from('.port_slide_wrapper', {opacity: 0, y:gapY})
            
                ScrollTrigger.create({
                    trigger: portCon,
                    start:'0% 70%',
                    end: '30% 100%',
                    animation:potl02,
                    scrub:2,
                });

                let potl03 = gsap.to(portBox, {
                    scrollTrigger: {
                        trigger: portBox,
                        pin: true,
                        start: 'center center',
                        end: '+=' + portSlide.length * 70 + '%',
                        scrub:4,
                        onUpdate: self => portProgress(self),
                    }
                });
        
                function portProgress(self){
                    let index = Math.min(Math.floor(self.progress * portSlide.length), portSlide.length - 1);
                    if(index !== portIndex) {
                        gsap.to(slide, { x: -100 * index + '%', duration: 0.6, overwrite: 'auto'});
                        portPaging(index);
                    }
                }

                // 페이지 표시를 누르면 그 프로젝트 위치로 스크롤
                portMove = index => {
                    let st = potl03.scrollTrigger;
                    window.scrollTo({top: st.start + (st.end - st.start) * (index + 0.5) / portSlide.length, behavior: 'instant'});
                };

                // 화면이 좁아져 슬라이드가 풀리면 처음 상태로
                return () => {
                    portMove = null;
                    portPaging(0);
                };
            } else {
                $('.port_slide_box .port_slide').each(function(idx,item) {
                    var $this = $(this),
                        portImg = $this.find('.port_img'),
                        portInfoTit = $this.find('.port_info_tit'),
                        portInfo = $this.find('.port_info'),
                        portLink = $this.find('.link');

                    let potl04 = gsap.timeline({
                        defaults: {
                        	ease:'none',
                        }
                    })
                    .from(portImg, {opacity: 0, y:gapY, duration:'0.6'})
                    .from(portInfoTit, {opacity: 0, y:gapY})
                    .from(portInfo, {opacity: 0, y:gapY})
                    .from(portLink, {opacity: 0, y:gapY})
                
                    ScrollTrigger.create({
                        trigger:item,
                        start:'0% 70%',
                        end: '80% 80%',
                        animation:potl04,
                        scrub:5
                    });
                });
            }
        }
    });



    //goodbye
    mm.add('(prefers-reduced-motion: no-preference)', () => {

        if($('#goodbye').length > 0) {
            gsap.timeline({
                scrollTrigger: {
                    trigger:'#goodbye',
                    start:'0% 55%',
                    toggleActions:'play none none reverse',
                }
            })
            .from('#goodbye .section_tit .char', {opacity: 0, y:gapY/2, duration:0.7, ease:'back.out(1.8)', stagger:{each:0.07}})
            .from('#goodbye .section_tit_txt, #goodbye .bye_link', {opacity: 0, y:30, duration:0.6, ease:'power2.out', stagger:0.12, clearProps:'transform'}, '-=0.3');
        }
    });


});