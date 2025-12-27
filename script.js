document.addEventListener('DOMContentLoaded', () => {
    // --- 資料區 ---

    // 個人資料
    const profileData = {
        nickname: "Shaun",
        photo: "image/watashi.png",
        likes: "動漫、畫畫、剪輯、音樂",
        status: "創作中 ✨",
        tools: "Premiere Pro, After Effects, Clip Studio Paint",
        intro: "熱愛動漫文化，致力於透過畫筆和剪輯，將心中的奇幻世界具象化。這是我記錄創作作品的小小空間。"
    };

    // 畫畫作品
    const drawingWorks = [
        { src: "image/ei.png", alt: "作品 1" },
        { src: "image/soyo and anon.png", alt: "作品 2" }
    ];

    // 影片作品 (MAD/AMV)
    const videoWorks = [
        {
            type: "iframe",
            src: "https://www.youtube.com/embed/xLK6lQ49akI"
        },
        {
            type: "iframe",
            src: "//player.bilibili.com/player.html?isOutside=true&aid=115305913327006&bvid=BV1rdHMzYERA&cid=33948829541&p=1&autoplay=0&t=0"
        }
    ];

    // 頻道連結
    const channelLinks = [
        { href: "https://space.bilibili.com/494018788", icon: "fab fa-bilibili", text: "Bilibili" },
        { href: "https://www.youtube.com/@Shaunxuan", icon: "fab fa-youtube", text: "YouTube" }
    ];

    // 聯絡方式
    const contactData = {
        email: "shaunxuan0612@gmail.com"
    };

    // --- 渲染邏輯 ---

    // 1. 渲染個人資料
    const profileContainer = document.getElementById('profile-info');
    if (profileContainer) {
        profileContainer.innerHTML = `
            <div class="profile-avatar">
                <img src="${profileData.photo}" alt="${profileData.nickname}">
            </div>
            <div class="profile-details">
                <p><strong>暱稱：</strong> ${profileData.nickname}</p>
                <p><strong>喜好：</strong> ${profileData.likes}</p>
                <p><strong>狀態：</strong> ${profileData.status}</p>
                <p><strong>使用工具：</strong> ${profileData.tools}</p>
                <p><strong>簡介：</strong> ${profileData.intro}</p>
            </div>
        `;
    }

    // 2. 渲染畫畫作品
    const drawingGallery = document.getElementById('drawing-gallery');
    if (drawingGallery) {
        drawingWorks.forEach(work => {
            const div = document.createElement('div');
            div.className = 'gallery-item';
            div.innerHTML = `<img src="${work.src}" alt="${work.alt}">`;
            drawingGallery.appendChild(div);
        });
    }

    // 3. 渲染影片作品
    const videoGallery = document.getElementById('video-gallery');
    if (videoGallery) {
        videoWorks.forEach(work => {
            const div = document.createElement('div');
            div.className = 'video-item';
            if (work.type === 'iframe') {
                div.innerHTML = `<iframe src="${work.src}" title="Video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen scrolling="no" border="0" framespacing="0"></iframe>`;
            } else if (work.type === 'link') {
                div.innerHTML = `
                    <a href="${work.href}" target="_blank" class="bilibili-link">
                        <img src="${work.imgSrc}" alt="${work.alt}">
                        <span>${work.text}</span>
                    </a>
                `;
            }
            videoGallery.appendChild(div);
        });
    }

    // 4. 渲染頻道連結
    const socialLinksContainer = document.getElementById('social-links');
    if (socialLinksContainer) {
        channelLinks.forEach(link => {
            const a = document.createElement('a');
            a.href = link.href;
            a.target = "_blank";
            a.className = "social-item";
            a.innerHTML = `<i class="${link.icon}"></i> ${link.text}`;
            socialLinksContainer.appendChild(a);
        });
    }

    // 5. 渲染聯絡方式
    const contactContainer = document.getElementById('contact-info');
    if (contactContainer) {
        contactContainer.innerHTML = `<p>電子郵件：<a>${contactData.email}</a></p>`;
    }

    // 6. 深色/淺色模式切換功能
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            body.classList.add('mode-transitioning');
            
            // 等待 300ms (動畫跑一半，螢幕被遮住時) 再切換主題
            setTimeout(() => {
                body.classList.toggle('dark-mode');
                body.classList.toggle('light-mode');
                const icon = themeToggle.querySelector('i');
                if (body.classList.contains('dark-mode')) {
                    icon.classList.remove('fa-sun');
                    icon.classList.add('fa-moon');
                } else {
                    icon.classList.remove('fa-moon');
                    icon.classList.add('fa-sun');
                }
            }, 300);

            // 動畫結束後移除 class
            setTimeout(() => body.classList.remove('mode-transitioning'), 600);
        });
    }

    // --- 7. 頁面切換邏輯 (SPA 模式) ---
    const sections = document.querySelectorAll('main > section');
    const navLinks = document.querySelectorAll('.nav-menu a, header h1 a');

    function switchPage(targetId) {
        // 1. 隱藏所有區塊 (包含首頁 Hero 區塊，確保切換時不殘留)
        sections.forEach(section => {
            section.classList.remove('active');
        });

        // 2. 顯示目標區塊
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            targetSection.classList.add('active');
        }
        
        // 3. 處理聯絡方式區塊 (首頁隱藏，其他頁面顯示)
        const contactSection = document.getElementById('contact');
        if (contactSection) {
            if (targetId === '#hero') {
                contactSection.classList.remove('active');
            } else {
                contactSection.classList.add('active');
            }
        }

        // 4. 捲動回頂部 (模擬換頁效果)
        window.scrollTo(0, 0);
    }

    // 綁定選單點擊事件
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault(); // 阻止預設的錨點跳轉行為
            const targetId = link.getAttribute('href'); // 取得目標 ID (例如 #about)
            switchPage(targetId);
        });
    });
});