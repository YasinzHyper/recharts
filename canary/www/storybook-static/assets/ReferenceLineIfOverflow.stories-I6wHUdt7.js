import{R as e}from"./iframe-BIHmtA2N.js";import{R as a}from"./zIndexSlice-C0ES_mdy.js";import{C as p}from"./ComposedChart-BGFgud_s.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-C74lzh2k.js";import{X as f}from"./XAxis-CkbiAnCJ.js";import{Y as l}from"./YAxis-Cbgo2Ajj.js";import{L as d}from"./Line-CUaRwU-M.js";import{R as h}from"./ReferenceLine-BSTHmvZh.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BdpR2gqG.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CU4S6i35.js";import"./index-D9hlA6ac.js";import"./index-NRiXMgD2.js";import"./RechartsWrapper-DHbSedXi.js";import"./axisSelectors-DEMGcOml.js";import"./polarAxisSelectors-DfOtQy29.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-6_O0MHX7.js";import"./index-C3hx7YeG.js";import"./renderedTicksSlice-EGoRxCl1.js";import"./index-DV2GD1_9.js";import"./fillDefinitions-CR5HiSbu.js";import"./CartesianChart-CJv9DQTv.js";import"./chartDataContext-ohQo2MIZ.js";import"./CategoricalChart-zMMIWHUe.js";import"./CartesianAxis-BUNYTjmt.js";import"./tags-1ets24TJ.js";import"./Layer-BHn-6brr.js";import"./Text-Dt5x-5Cn.js";import"./ZIndexLayer-CALCtm4O.js";import"./Label-CUzYTQzY.js";import"./types-C2Obrqh6.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-Bukf6Qov.js";import"./step-1QH01R3V.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DLrVHNib.js";import"./dataEntryStyles-DRCJciFj.js";import"./ActivePoints-DXJSXmzk.js";import"./Dot-Va_eP3MM.js";import"./Symbols-BtAYe0LD.js";import"./symbol-CKudb6z9.js";import"./activeStyles-CD9JS1JT.js";import"./ErrorBarContext-CPJZs7x0.js";import"./SetGraphicalItem-BHhrCcOn.js";import"./useIsDotOffScreen-Dxmq5QZS.js";import"./ActiveShapeUtils-C_2syBcX.js";import"./useEffectiveDataKey-DqVRdfS8.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,ve={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ye=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
          <Line dataKey="uv" />
          <ReferenceLine ifOverflow="extendDomain" y={1700} />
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
     * assert that when ifOverflow="extendDomain" 1800 becomes the new domain y-max.
     * this test will fail when the user changes the ifOverflow arg, but it will give us confidence
     * that 'extendDomain' behavior remains the same.
     */
    expect(await findByText('1800')).toBeInTheDocument();
  }
}`,...(n=(o=t.parameters)==null?void 0:o.docs)==null?void 0:n.source}}};export{t as IfOverflow,ye as __namedExportsOrder,ve as default};
