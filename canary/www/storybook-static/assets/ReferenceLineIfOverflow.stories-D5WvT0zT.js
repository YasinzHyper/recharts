import{R as e}from"./iframe-odmyyXkA.js";import{R as a}from"./zIndexSlice-BGa8c8vQ.js";import{C as p}from"./ComposedChart-Dr99tKxn.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-Bt03x5M3.js";import{X as f}from"./XAxis-D_LE9NXN.js";import{Y as l}from"./YAxis-DAncBXX1.js";import{L as d}from"./Line-DCNk5b7S.js";import{R as h}from"./ReferenceLine-TsRDmWcd.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CsCwOl3m.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-st-VCmV0.js";import"./index-1srybQT4.js";import"./index-CE3gbA1c.js";import"./RechartsWrapper-Dmh6BkgP.js";import"./axisSelectors-BY4MbHx5.js";import"./polarAxisSelectors-D_0Zh59T.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CpFVam3b.js";import"./index-DDfaQcMU.js";import"./renderedTicksSlice-OIAyQ9vH.js";import"./index-BtLC2Azz.js";import"./fillDefinitions-9eGEexlI.js";import"./CartesianChart-Ba8IT4Dv.js";import"./chartDataContext-Cy2OAzCj.js";import"./CategoricalChart-DSzJhKcE.js";import"./CartesianAxis-CEngS970.js";import"./tags-1ets24TJ.js";import"./Layer-D4HU0Mm8.js";import"./Text-CbgNmpzC.js";import"./ZIndexLayer-C7wkb09F.js";import"./Label-C8MMZqPe.js";import"./types-BWkqFJhF.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-D5pazv03.js";import"./step-BokTqpjW.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-Da7qaJ5-.js";import"./useAnimationId-Cy7FBVNL.js";import"./dataEntryStyles-DVKBAOX2.js";import"./ActivePoints-7mqZlHJa.js";import"./Dot-DEy31QRt.js";import"./Symbols-G-3qTQ2p.js";import"./symbol-BUtRgYTK.js";import"./activeStyles-g7XLZhTA.js";import"./ErrorBarContext-D8_s2xPV.js";import"./SetGraphicalItem-lzHK9JP1.js";import"./useIsDotOffScreen-C_U4rsSA.js";import"./ActiveShapeUtils-Bkbgwws1.js";import"./useEffectiveDataKey-CE1KTdm2.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,ye={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:n})=>{const{findByText:m}=v(n);w(await m("1800")).toBeInTheDocument()}},xe=["IfOverflow"];var r,o,i;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(i=(o=t.parameters)==null?void 0:o.docs)==null?void 0:i.source}}};export{t as IfOverflow,xe as __namedExportsOrder,ye as default};
