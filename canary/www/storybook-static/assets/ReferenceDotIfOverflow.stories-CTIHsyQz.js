import{R as e}from"./iframe-CjJvU47v.js";import{R as m}from"./zIndexSlice-2xiPimMt.js";import{C as p}from"./ComposedChart-DJWyFNH6.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-TIme5nFD.js";import{X as f}from"./XAxis-DWRlHZ97.js";import{Y as l}from"./YAxis-B0ocN2TH.js";import{R as d}from"./ReferenceDot-AE4tjuJu.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BkfJrHUf.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-OsGFyRNn.js";import"./index-Df8t_Isu.js";import"./index-BM1Kdwhg.js";import"./RechartsWrapper-ChXKQFoS.js";import"./axisSelectors-Cp__Wzs4.js";import"./viewport-Detbr-sy.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CEMSnDC_.js";import"./index-Dwlk1Iiz.js";import"./renderedTicksSlice-BsrMKgb5.js";import"./index-BgUqIq5B.js";import"./fillDefinitions-FcKfBuCs.js";import"./CartesianChart-DCvOmsGn.js";import"./chartDataContext-ijZG1aSu.js";import"./CategoricalChart-CtWD8LDk.js";import"./getTicks-CPkAROQ1.js";import"./Text-DbBydsH3.js";import"./ZIndexLayer-B_j6ouwU.js";import"./CartesianAxis-DFDXhxxZ.js";import"./tags-1ets24TJ.js";import"./Layer-CESv7OIc.js";import"./Label-COFh-XYn.js";import"./types-CPm3eBXZ.js";import"./zoomAnimationRegistry-vDOc2be2.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-CJPYZA_J.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},re=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(n=(o=t.parameters)==null?void 0:o.docs)==null?void 0:n.source}}};export{t as IfOverflow,re as __namedExportsOrder,te as default};
