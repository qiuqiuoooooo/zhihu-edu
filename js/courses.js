// 课程页面JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // 搜索功能
    const searchInput = document.getElementById('courseSearch');
    const searchBtn = document.querySelector('.search-btn');
    const courseCards = document.querySelectorAll('.course-card');
    
    // 快速筛选标签
    const filterTags = document.querySelectorAll('.tag');
    
    // 筛选器
    const categoryCheckboxes = document.querySelectorAll('input[name="category"]');
    const priceRadios = document.querySelectorAll('input[name="price"]');
    const durationCheckboxes = document.querySelectorAll('input[name="duration"]');
    const levelCheckboxes = document.querySelectorAll('input[name="level"]');
    const clearFiltersBtn = document.querySelector('.clear-filters-btn');
    
    // 排序选择器
    const sortSelect = document.querySelector('.sort-select');
    
    // 视图切换
    const viewBtns = document.querySelectorAll('.view-btn');
    const coursesGrid = document.querySelector('.courses-grid');
    
    // 收藏功能
    const favoriteButtons = document.querySelectorAll('.course-favorite');
    
    // 分页
    const pageButtons = document.querySelectorAll('.page-btn');
    
    // 结果计数
    const resultsInfo = document.querySelector('.results-info span');

    // 搜索功能
    function performSearch() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        
        courseCards.forEach(card => {
            const title = card.querySelector('.course-title').textContent.toLowerCase();
            const instructor = card.querySelector('.course-instructor').textContent.toLowerCase();
            
            const matchesSearch = title.includes(searchTerm) || instructor.includes(searchTerm);
            const matchesFilters = applyFilters(card);
            
            if (matchesSearch && matchesFilters) {
                card.style.display = 'block';
                card.style.animation = 'fadeInUp 0.3s ease-out';
            } else {
                card.style.display = 'none';
            }
        });
        
        updateResultsCount();
    }

    // 应用筛选器
    function applyFilters(card) {
        // 分类筛选
        const selectedCategories = Array.from(categoryCheckboxes)
            .filter(cb => cb.checked)
            .map(cb => cb.value);
        
        if (selectedCategories.length > 0) {
            const cardCategory = card.dataset.category;
            if (!selectedCategories.includes(cardCategory)) {
                return false;
            }
        }
        
        // 价格筛选
        const selectedPrice = document.querySelector('input[name="price"]:checked').value;
        if (selectedPrice !== 'all') {
            const cardPrice = card.dataset.price;
            if (cardPrice !== selectedPrice) {
                return false;
            }
        }
        
        // 时长筛选
        const selectedDurations = Array.from(durationCheckboxes)
            .filter(cb => cb.checked)
            .map(cb => cb.value);
        
        if (selectedDurations.length > 0) {
            const cardDuration = card.dataset.duration;
            if (!selectedDurations.includes(cardDuration)) {
                return false;
            }
        }
        
        // 难度筛选
        const selectedLevels = Array.from(levelCheckboxes)
            .filter(cb => cb.checked)
            .map(cb => cb.value);
        
        if (selectedLevels.length > 0) {
            const cardLevel = card.dataset.level;
            if (!selectedLevels.includes(cardLevel)) {
                return false;
            }
        }
        
        return true;
    }

    // 更新结果计数
    function updateResultsCount() {
        const visibleCards = Array.from(courseCards).filter(card => 
            card.style.display !== 'none'
        ).length;
        
        resultsInfo.innerHTML = `找到 <strong>${visibleCards.toLocaleString()}</strong> 门课程`;
    }

    // 清除筛选
    function clearFilters() {
        categoryCheckboxes.forEach(cb => cb.checked = false);
        priceRadios.forEach(rb => {
            if (rb.value === 'all') rb.checked = true;
        });
        durationCheckboxes.forEach(cb => cb.checked = false);
        levelCheckboxes.forEach(cb => cb.checked = false);
        searchInput.value = '';
        
        courseCards.forEach(card => {
            card.style.display = 'block';
        });
        
        updateResultsCount();
        showNotification('筛选条件已清除');
    }

    // 排序功能
    function sortCourses(sortBy) {
        const cardsArray = Array.from(courseCards);
        
        cardsArray.sort((a, b) => {
            switch(sortBy) {
                case 'popular':
                    // 按评分排序
                    const ratingA = parseFloat(a.querySelector('.rating-score').textContent);
                    const ratingB = parseFloat(b.querySelector('.rating-score').textContent);
                    return ratingB - ratingA;
                    
                case 'newest':
                    // 按课程标签排序（新课优先）
                    const tagA = a.querySelector('.course-tag');
                    const tagB = b.querySelector('.course-tag');
                    if (tagA && tagA.classList.contains('new')) return -1;
                    if (tagB && tagB.classList.contains('new')) return 1;
                    return 0;
                    
                case 'rating':
                    // 按评分数量排序
                    const countA = parseInt(a.querySelector('.rating-count').textContent.replace(/[()]/g, ''));
                    const countB = parseInt(b.querySelector('.rating-count').textContent.replace(/[()]/g, ''));
                    return countB - countA;
                    
                case 'price-low':
                    // 按价格从低到高
                    const priceA = parseFloat(a.querySelector('.original-price').textContent.replace(/[¥,]/g, ''));
                    const priceB = parseFloat(b.querySelector('.original-price').textContent.replace(/[¥,]/g, ''));
                    return priceA - priceB;
                    
                case 'price-high':
                    // 按价格从高到低
                    const priceHighA = parseFloat(a.querySelector('.original-price').textContent.replace(/[¥,]/g, ''));
                    const priceHighB = parseFloat(b.querySelector('.original-price').textContent.replace(/[¥,]/g, ''));
                    return priceHighB - priceHighA;
                    
                default:
                    // 默认按相关性
                    return 0;
            }
        });
        
        // 重新排列DOM元素
        cardsArray.forEach(card => {
            coursesGrid.appendChild(card);
        });
    }

    // 视图切换
    function switchView(view) {
        if (view === 'list') {
            coursesGrid.classList.add('list-view');
        } else {
            coursesGrid.classList.remove('list-view');
        }
        
        viewBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.view === view);
        });
        
        // 保存用户偏好
        localStorage.setItem('preferredView', view);
    }

    // 收藏功能
    function toggleFavorite(button) {
        const card = button.closest('.course-card');
        const title = card.querySelector('.course-title').textContent;
        const icon = button.querySelector('i');
        
        button.classList.toggle('favorited');
        
        if (button.classList.contains('favorited')) {
            icon.classList.remove('far');
            icon.classList.add('fas');
            showNotification(`已收藏《${title}》`);
            
            // 添加到收藏列表
            const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
            if (!favorites.includes(title)) {
                favorites.push(title);
                localStorage.setItem('favorites', JSON.stringify(favorites));
            }
        } else {
            icon.classList.remove('fas');
            icon.classList.add('far');
            showNotification(`已取消收藏《${title}》`);
            
            // 从收藏列表移除
            const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
            const index = favorites.indexOf(title);
            if (index > -1) {
                favorites.splice(index, 1);
                localStorage.setItem('favorites', JSON.stringify(favorites));
            }
        }
    }

    // 分页功能
    function goToPage(page) {
        // 这里应该从服务器获取对应页面的数据
        // 现在只是更新UI状态
        pageButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.textContent === page.toString()) {
                btn.classList.add('active');
            }
        });
        
        // 滚动到顶部
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        showNotification(`正在加载第 ${page} 页...`);
    }

    // 快速标签点击
    filterTags.forEach(tag => {
        tag.addEventListener('click', function() {
            searchInput.value = this.textContent;
            performSearch();
            
            // 高亮选中的标签
            filterTags.forEach(t => t.style.background = 'white');
            this.style.background = 'var(--primary-color)';
            this.style.color = 'white';
        });
    });

    // 事件监听器
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keyup', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    // 筛选器变化监听
    [...categoryCheckboxes, ...priceRadios, ...durationCheckboxes, ...levelCheckboxes].forEach(input => {
        input.addEventListener('change', function() {
            courseCards.forEach(card => {
                const matchesFilters = applyFilters(card);
                const searchTerm = searchInput.value.toLowerCase().trim();
                
                if (searchTerm) {
                    const title = card.querySelector('.course-title').textContent.toLowerCase();
                    const instructor = card.querySelector('.course-instructor').textContent.toLowerCase();
                    const matchesSearch = title.includes(searchTerm) || instructor.includes(searchTerm);
                    
                    card.style.display = matchesSearch && matchesFilters ? 'block' : 'none';
                } else {
                    card.style.display = matchesFilters ? 'block' : 'none';
                }
            });
            updateResultsCount();
        });
    });

    clearFiltersBtn.addEventListener('click', clearFilters);
    
    sortSelect.addEventListener('change', function() {
        sortCourses(this.value);
    });

    viewBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            switchView(this.dataset.view);
        });
    });

    favoriteButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleFavorite(this);
        });
    });

    pageButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            if (!this.disabled && this.textContent) {
                goToPage(parseInt(this.textContent));
            }
        });
    });

    // 课程卡片点击
    courseCards.forEach(card => {
        card.addEventListener('click', function() {
            const title = this.querySelector('.course-title').textContent;
            showNotification(`正在打开课程：《${title}》`);
            // 这里可以添加跳转到课程详情页的逻辑
        });
    });

    // 初始化收藏状态
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    favoriteButtons.forEach(btn => {
        const card = btn.closest('.course-card');
        const title = card.querySelector('.course-title').textContent;
        
        if (favorites.includes(title)) {
            btn.classList.add('favorited');
            btn.querySelector('i').classList.remove('far');
            btn.querySelector('i').classList.add('fas');
        }
    });

    // 恢复用户视图偏好
    const preferredView = localStorage.getItem('preferredView') || 'grid';
    switchView(preferredView);

    // 加载动画
    window.addEventListener('load', function() {
        courseCards.forEach((card, index) => {
            setTimeout(() => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                card.style.animation = 'fadeInUp 0.5s ease-out forwards';
            }, index * 50);
        });
    });

    // 无限滚动（可选功能）
    let isLoading = false;
    window.addEventListener('scroll', function() {
        if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 1000) {
            if (!isLoading) {
                isLoading = true;
                // 这里可以添加加载更多课程的逻辑
                showNotification('正在加载更多课程...');
                setTimeout(() => {
                    isLoading = false;
                }, 1000);
            }
        }
    });

    // 键盘快捷键
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + K 聚焦搜索框
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            searchInput.focus();
        }
        
        // Escape 清除搜索
        if (e.key === 'Escape' && document.activeElement === searchInput) {
            searchInput.value = '';
            searchInput.blur();
            performSearch();
        }
    });

    console.log('课程页面JavaScript已加载完成！');
});