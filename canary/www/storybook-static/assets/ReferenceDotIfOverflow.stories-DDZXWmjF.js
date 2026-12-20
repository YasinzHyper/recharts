import{R as e}from"./iframe-DRcUkncd.js";import{R as m}from"./zIndexSlice-BShzCBqg.js";import{C as s}from"./ComposedChart-CtYUCsQy.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-DE4S6CD_.js";import{X as f}from"./XAxis-CJdYvcfm.js";import{Y as l}from"./YAxis-BvPih46Z.js";import{R as d}from"./ReferenceDot-BvkT3gtH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BgmRCT6K.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BMDNL3ca.js";import"./index-CAOY46Ig.js";import"./index-B912a2xp.js";import"./RechartsWrapper-CR-RxEpf.js";import"./axisSelectors-CmBQXCS7.js";import"./polarAxisSelectors-CiisbbZ4.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BvHbQZxx.js";import"./index-Cr20FFfD.js";import"./renderedTicksSlice-Bw0Zpuc_.js";import"./index-Bg-ogfdO.js";import"./fillDefinitions-CyvSKawG.js";import"./CartesianChart-CfuBxwSO.js";import"./chartDataContext-BClIB1cp.js";import"./CategoricalChart-DMJ2Kzdc.js";import"./CartesianAxis-BDoQmuoe.js";import"./tags-1ets24TJ.js";import"./Layer-ot8ZOjgD.js";import"./Text-itgR2C9b.js";import"./ZIndexLayer-oX6iMGGU.js";import"./Label-BOzhwo0D.js";import"./types-CZOyIKkP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-DR_rUYuN.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={pageData} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis type="number" />
          <ReferenceDot ifOverflow="extendDomain" x="Page E" y={1700} r={100} />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const {
      findByText
    } = within(canvasElement);
    /**
     * assert that when ifOverflow="extendDomain" 1900 becomes the new domain y-max.
     * this test will fail when the user changes the ifOverflow arg, but it will give us confidence
     * that 'extendDomain' behavior remains the same.
     */
    expect(await findByText('1800')).toBeInTheDocument();
  }
}`,...(o=(n=t.parameters)==null?void 0:n.docs)==null?void 0:o.source}}};export{t as IfOverflow,ee as __namedExportsOrder,$ as default};
