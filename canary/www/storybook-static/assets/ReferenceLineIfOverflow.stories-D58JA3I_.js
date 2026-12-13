import{R as e}from"./iframe-V2kFFY6J.js";import{R as a}from"./zIndexSlice-C0pZPWvV.js";import{C as p}from"./ComposedChart-AIvyRZmQ.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-BxOle2aU.js";import{X as f}from"./XAxis-Dopdff5G.js";import{Y as l}from"./YAxis-Di_g4gIS.js";import{L as d}from"./Line-BO2tW6Me.js";import{R as h}from"./ReferenceLine-BGO7VHL7.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DpK8GuXe.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BypXD8NR.js";import"./index-BUOsQxy7.js";import"./index-B79TXv81.js";import"./RechartsWrapper-DOxC-wDd.js";import"./axisSelectors-CTsOTVr5.js";import"./polarAxisSelectors-DRZ9YFQv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BduujUIw.js";import"./index-D06StUAt.js";import"./renderedTicksSlice-D5fdRQy7.js";import"./index-DbFfnNKv.js";import"./fillDefinitions-gzoYfmjt.js";import"./CartesianChart-SsO7rnnW.js";import"./chartDataContext-CjPmHj3G.js";import"./CategoricalChart-CNGnL-NO.js";import"./CartesianAxis-Go5z1Jz3.js";import"./tags-1ets24TJ.js";import"./Layer-Cxat3rQz.js";import"./Text-CAJzDwsZ.js";import"./ZIndexLayer-BrGY1SwO.js";import"./Label-C1xJXven.js";import"./types-DT1Bsrs-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-Cf-h8mGR.js";import"./Curve-X8KzKMe0.js";import"./step-CL3-pED3.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Cawc8enT.js";import"./dataEntryStyles-D5rS-iYb.js";import"./ActivePoints-OqRGi81-.js";import"./Dot-B1W17kuH.js";import"./activeStyles-B4k0x5_V.js";import"./Symbols-CjK2sD7R.js";import"./symbol-CW1ELGGS.js";import"./ErrorBarContext-D2mFETLZ.js";import"./SetGraphicalItem-L9yi6H8D.js";import"./ActiveShapeUtils-BnSW_een.js";import"./useEffectiveDataKey-CHdlngOR.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(n=(o=t.parameters)==null?void 0:o.docs)==null?void 0:n.source}}};export{t as IfOverflow,ve as __namedExportsOrder,we as default};
