const { createApp, ref, computed } = Vue

createApp({
  setup() {
    const flowMenus = [
      { title: '市场分析', desc: 'AI 竞品与趋势', icon: '📈' },
      { title: '客户挖掘', desc: '多渠道数据采集', icon: '👥' },
      { title: '数据清洗', desc: '信息校验过滤', icon: '🛡' },
      { title: '智能撰写', desc: 'AI 开发信生成', icon: '✨' },
      { title: '自动发送', desc: '邮件批量发送', icon: '✈️' }
    ]

    const countries = [
      { code: 'US', cn: '美国', en: 'United States' },
      { code: 'GB', cn: '英国', en: 'United Kingdom' },
      { code: 'DE', cn: '德国', en: 'Germany' },
      { code: 'FR', cn: '法国', en: 'France' },
      { code: 'JP', cn: '日本', en: 'Japan' },
      { code: 'KR', cn: '韩国', en: 'South Korea' },
      { code: 'BR', cn: '巴西', en: 'Brazil' },
      { code: 'MX', cn: '墨西哥', en: 'Mexico' },
      { code: 'IN', cn: '印度', en: 'India' },
      { code: 'SA', cn: '沙特阿拉伯', en: 'Saudi Arabia' }
    ]

    const categories = [
      '消费电子', '智能家居', '美妆护肤', '健康保健', '户外运动', '汽车配件', '宠物用品', '母婴用品',
      '食品饮料', '服装鞋帽', '家具家居', '工业设备', '新能源', '农业机械', '医疗器械', '建筑材料',
      '五金工具', '安防监控', '办公用品', '玩具礼品'
    ]

    const keyword = ref('')
    const productName = ref('')
    const selectedCountry = ref('')
    const selectedCategory = ref('')

    const filteredCountries = computed(() => {
      const key = keyword.value.trim().toLowerCase()
      if (!key) return countries
      return countries.filter((c) => c.code.toLowerCase().includes(key) || c.cn.includes(key) || c.en.toLowerCase().includes(key))
    })

    const canStart = computed(() => productName.value && selectedCountry.value && selectedCategory.value)

    return {
      flowMenus,
      categories,
      keyword,
      productName,
      selectedCountry,
      selectedCategory,
      filteredCountries,
      canStart
    }
  },
  template: `
    <div class="page">
      <aside class="sidebar">
        <div class="brand">
          <div class="brand-icon">✦</div>
          <div>
            <h1>AI Skills</h1>
            <p>智能全球营销平台</p>
          </div>
        </div>

        <div class="menu-title">工作流程</div>
        <ul class="menu">
          <li class="menu-item">
            <span class="emoji-icon">🕘</span>
            <div><strong>数据统计</strong><span>历史记录与统计</span></div>
          </li>
          <li class="menu-item active">
            <span class="emoji-icon">📦</span>
            <div><strong>产品配置</strong><span>选择国家与商品</span></div>
            <i class="dot" />
          </li>
          <li class="menu-item" v-for="(item, idx) in flowMenus" :key="idx">
            <span class="emoji-icon">{{ item.icon }}</span>
            <div><strong>{{ item.title }}</strong><span>{{ item.desc }}</span></div>
          </li>
        </ul>

        <div class="bottom-tools">
          <div class="setting">⚙ 系统配置</div>
          <div class="tip">演示模式<br />配置 API 密钥后可连接真实服务</div>
        </div>
      </aside>

      <main class="content">
        <header class="topbar">
          <div class="helper">请先配置推广产品和目标国家</div>
          <div class="profile">
            <div>
              <strong>AI Skills Platform</strong>
              <span>v2.0 · Enterprise Edition</span>
            </div>
            <div class="avatar">AI</div>
          </div>
        </header>

        <section class="hero">
          <div class="step">✧ STEP 1</div>
          <h2>产品与市场配置</h2>
          <p>选择目标推广国家和商品信息，AI 将基于此进行深度市场分析</p>
        </section>

        <section class="grid">
          <el-card shadow="never" class="card countries">
            <template #header>
              <div class="card-header">
                <span class="icon blue">🌐</span>
                <div>
                  <h3>目标国家</h3>
                  <p>选择商品推广的目标市场</p>
                </div>
              </div>
            </template>

            <el-input v-model="keyword" placeholder="搜索国家..." size="large" />

            <div class="country-list">
              <button
                v-for="country in filteredCountries"
                :key="country.code"
                class="country"
                :class="{ selected: selectedCountry === country.code }"
                @click="selectedCountry = country.code"
              >
                <span class="code">{{ country.code }}</span>
                <div>
                  <strong>{{ country.cn }}</strong>
                  <small>{{ country.en }}</small>
                </div>
              </button>
            </div>
          </el-card>

          <div class="right-panel">
            <el-card shadow="never" class="card">
              <template #header>
                <div class="card-header">
                  <span class="icon orange">📦</span>
                  <div>
                    <h3>商品名称</h3>
                    <p>输入需要推广的商品名称</p>
                  </div>
                </div>
              </template>
              <el-input
                v-model="productName"
                size="large"
                placeholder="例如：智能扫地机器人、无线蓝牙耳机..."
              />
            </el-card>

            <el-card shadow="never" class="card">
              <template #header>
                <div class="card-header">
                  <span class="icon green">🏷</span>
                  <div>
                    <h3>商品类目</h3>
                    <p>选择商品所属类目</p>
                  </div>
                </div>
              </template>

              <div class="tags">
                <el-tag
                  v-for="tag in categories"
                  :key="tag"
                  effect="plain"
                  round
                  class="tag"
                  :class="{ selected: selectedCategory === tag }"
                  @click="selectedCategory = tag"
                >
                  {{ tag }}
                </el-tag>
              </div>
            </el-card>
          </div>
        </section>

        <div class="actions">
          <el-button type="primary" size="large" :disabled="!canStart">开始 AI 分析 →</el-button>
        </div>
      </main>
    </div>
  `
}).use(ElementPlus).mount('#app')
