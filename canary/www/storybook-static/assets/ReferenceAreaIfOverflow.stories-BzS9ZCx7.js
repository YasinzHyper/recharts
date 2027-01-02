import{R as e}from"./iframe-I8fkpKbX.js";import{R as p}from"./zIndexSlice-C-u94gFA.js";import{C as s}from"./ComposedChart-CglqU132.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-Cv2zx2uk.js";import{X as d}from"./XAxis-C6NimgqD.js";import{Y as l}from"./YAxis-CwQTXpeQ.js";import{R as h}from"./ReferenceArea-CB0g5biF.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DFH6f0Jr.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CRt0RZ5K.js";import"./index-B-Ny1F60.js";import"./index-CSbNbYFj.js";import"./RechartsWrapper-BqWECgna.js";import"./axisSelectors-3h8zR9uM.js";import"./viewport-DChY-Rls.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-j-JuDtsy.js";import"./index-D1ypz_oo.js";import"./renderedTicksSlice-Dot0AeXj.js";import"./index-Cv-19nUv.js";import"./fillDefinitions-CROM74Nk.js";import"./CartesianChart-DHqdbL2T.js";import"./chartDataContext-foiDHJTA.js";import"./CategoricalChart-Clklebdc.js";import"./getTicks-CIQjGywX.js";import"./Text-C_l9wnSE.js";import"./ZIndexLayer-QJUCU9EB.js";import"./CartesianAxis-BOhgx-3b.js";import"./tags-1ets24TJ.js";import"./Layer-DxBBfB8o.js";import"./Label-DUYWj7zP.js";import"./types-Cwxdyzja.js";import"./zoomAnimationRegistry-D72vEN3h.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Rectangle-vbTNFSJH.js";import"./useAnimationId-l3Ct9kSz.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:o,within:x}=__STORYBOOK_MODULE_TEST__,oe={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(p,{width:"100%",height:500},e.createElement(s,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);o(await r("1900")).toBeInTheDocument(),o(await r("-950")).toBeInTheDocument()}},ne=["IfOverflow"];var n,a,i;t.parameters={...t.parameters,docs:{...(n=t.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
          <ReferenceArea x1="Page B" x2="Page E" y1={1890} y2={-1000} stroke="red" strokeOpacity={0.3} ifOverflow="extendDomain" />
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
    expect(await findByText('1900')).toBeInTheDocument();
    expect(await findByText('-950')).toBeInTheDocument();
  }
}`,...(i=(a=t.parameters)==null?void 0:a.docs)==null?void 0:i.source}}};export{t as IfOverflow,ne as __namedExportsOrder,oe as default};
