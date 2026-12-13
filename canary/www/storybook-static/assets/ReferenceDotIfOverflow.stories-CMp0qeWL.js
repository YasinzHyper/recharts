import{R as e}from"./iframe-V2kFFY6J.js";import{R as m}from"./zIndexSlice-C0pZPWvV.js";import{C as s}from"./ComposedChart-AIvyRZmQ.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-BxOle2aU.js";import{X as f}from"./XAxis-Dopdff5G.js";import{Y as l}from"./YAxis-Di_g4gIS.js";import{R as d}from"./ReferenceDot-DLu_EIZa.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DpK8GuXe.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BypXD8NR.js";import"./index-BUOsQxy7.js";import"./index-B79TXv81.js";import"./RechartsWrapper-DOxC-wDd.js";import"./axisSelectors-CTsOTVr5.js";import"./polarAxisSelectors-DRZ9YFQv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BduujUIw.js";import"./index-D06StUAt.js";import"./renderedTicksSlice-D5fdRQy7.js";import"./index-DbFfnNKv.js";import"./fillDefinitions-gzoYfmjt.js";import"./CartesianChart-SsO7rnnW.js";import"./chartDataContext-CjPmHj3G.js";import"./CategoricalChart-CNGnL-NO.js";import"./CartesianAxis-Go5z1Jz3.js";import"./tags-1ets24TJ.js";import"./Layer-Cxat3rQz.js";import"./Text-CAJzDwsZ.js";import"./ZIndexLayer-BrGY1SwO.js";import"./Label-C1xJXven.js";import"./types-DT1Bsrs-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-B1W17kuH.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
